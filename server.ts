import express from 'express';
import path from 'path';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { getTeamMembers, getTeamMember, upsertTeamMember, deleteTeamMember } from './src/db/teamMembers.ts';
import { getSiteSetting, setSiteSetting } from './src/db/settings.ts';
import { createIdRequest, getIdRequests, updateIdRequestStatus, deleteIdRequest, getIdRequestByToken, invalidateIdRequestToken } from './src/db/idRequests.ts';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '50mb' })); // Increase for image uploads

  // API Routes
  app.get('/api/team', async (req, res) => {
    try {
      const members = await getTeamMembers();
      res.json(members);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to fetch team' });
    }
  });

  app.get('/api/team/:id', async (req, res) => {
    try {
      const member = await getTeamMember(req.params.id);
      if (!member) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.json(member);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to fetch team member' });
    }
  });

  // Protected routes for admin panel
  app.post('/api/team', requireAuth, async (req: AuthRequest, res) => {
    try {
      const member = await upsertTeamMember(req.body);
      res.json(member);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to save team member' });
    }
  });

  app.delete('/api/team/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      await deleteTeamMember(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to delete team member' });
    }
  });

  app.get('/api/settings/:id', async (req, res) => {
    try {
      const data = await getSiteSetting(req.params.id);
      res.json(data || {});
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to fetch settings' });
    }
  });

  app.post('/api/settings/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      const data = await setSiteSetting(req.params.id, req.body);
      res.json(data);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to update settings' });
    }
  });

  // ID Requests (Public to create, admin to view/update/export)
  app.post('/api/id-requests', async (req, res) => {
    try {
      const request = await createIdRequest({
        name: req.body.name,
        email: req.body.email,
        gender: req.body.gender,
        year: parseInt(req.body.year) || new Date().getFullYear(),
        role: req.body.role || '',
        skills: req.body.skills || '',
        description: req.body.description || '',
      });
      res.json(request);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to create request' });
    }
  });

  app.get('/api/id-requests', requireAuth, async (req: AuthRequest, res) => {
    try {
      const requests = await getIdRequests();
      res.json(requests);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to fetch requests' });
    }
  });

  app.put('/api/id-requests/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      // If setting to approved, automatically generate a token
      const generateToken = req.body.status === 'approved';
      const request = await updateIdRequestStatus(req.params.id, req.body.status, generateToken);
      res.json(request);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to update request' });
    }
  });

  // Registration by Token endpoints
  app.get('/api/register/:token', async (req, res) => {
    try {
      const request = await getIdRequestByToken(req.params.token);
      if (!request) {
        return res.status(404).json({ error: 'Invalid registration link.' });
      }
      if (request.tokenExpiresAt && new Date(request.tokenExpiresAt) < new Date()) {
        return res.status(400).json({ error: 'This registration link has expired (maximum 1 day). Please request a new one.' });
      }
      res.json(request);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to fetch registration data' });
    }
  });

  app.post('/api/register/:token', async (req, res) => {
    try {
      const request = await getIdRequestByToken(req.params.token);
      if (!request) {
        return res.status(404).json({ error: 'Invalid registration link.' });
      }
      if (request.tokenExpiresAt && new Date(request.tokenExpiresAt) < new Date()) {
        return res.status(400).json({ error: 'This registration link has expired.' });
      }

      // Upsert into team_members
      const newMember = await upsertTeamMember({
        id: req.body.id, // Custom slug
        name: req.body.name,
        role: req.body.role,
        bio: req.body.bio,
        photoUrl: req.body.photoUrl,
        coverUrl: req.body.coverUrl || '',
        achievements: req.body.achievements || [],
        skills: req.body.skills || [],
        linkedin: req.body.linkedin || '',
        instagram: req.body.instagram || '',
        github: req.body.github || '',
        phone: req.body.phone || '',
        email: req.body.email || '',
      });

      // Invalidate token
      await invalidateIdRequestToken(request.id);

      res.json(newMember);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to complete registration' });
    }
  });

  app.post('/api/id-requests/:id/send-approval-email', requireAuth, async (req: AuthRequest, res) => {
    try {
      const googleToken = req.headers['x-google-token'] as string;
      const { recipientEmail, recipientName, customMessage, token } = req.body;

      if (!recipientEmail || !token) {
        res.status(400).json({ error: 'Recipient email and valid approval token are required' });
        return;
      }

      if (!googleToken) {
        res.status(401).json({ error: 'Google Access Token is missing. Please sign in with Google.' });
        return;
      }

      const subject = `Action Required: Complete Your Nexus Team Registration (${recipientName || 'Member'})`;
      const sender = 'mohammedrahil176@gmail.com';
      
      const appUrl = process.env.VITE_APP_URL || req.headers.origin || 'http://localhost:3000';
      const registrationLink = `${appUrl}/register/${token}`;

      const emailBody = `Hi ${recipientName || 'there'},

Congratulations! Your Nexus Team ID Request has been APPROVED.

To complete your registration, build your digital ID card, and join the official directory, please fill out your full profile information using the secure link below:

${registrationLink}

Please Note: 
- This link is unique to you and will automatically expire in 24 hours.
- You will be asked to provide your details (photo, background, bio, skills, achievements, phone, and social links).
- Once submitted, your profile will be created automatically.

${customMessage ? `\nNote from Team Management:\n${customMessage}\n` : ''}

Thank you for being a part of Nexus!

Best regards,
Mohammed Raheel (CEO)
mohammedrahil176@gmail.com
Nexus Team
`;

      // Format RFC 2822 email message
      const utf8Subject = `=?utf-8?B?${Buffer.from(subject).toString('base64')}?=`;
      const messageParts = [
        `To: <${recipientEmail}>`,
        `Reply-To: "Mohammed Raheel" <${sender}>`,
        `Subject: ${utf8Subject}`,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=utf-8',
        'Content-Transfer-Encoding: 7bit',
        '',
        emailBody
      ];
      const message = messageParts.join('\r\n');

      // Base64URL encode for Gmail API
      const encodedMessage = Buffer.from(message)
        .toString('base64')
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');

      const gmailResponse = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${googleToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          raw: encodedMessage
        })
      });

      if (!gmailResponse.ok) {
        const errorData = await gmailResponse.json().catch(() => ({}));
        console.error('Gmail API error:', errorData);
        res.status(gmailResponse.status).json({ 
          error: errorData.error?.message || 'Failed to send email via Gmail API' 
        });
        return;
      }

      const result = await gmailResponse.json();
      res.json({ success: true, result });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to send approval email' });
    }
  });

  app.delete('/api/id-requests/:id', requireAuth, async (req: AuthRequest, res) => {
    try {
      await deleteIdRequest(req.params.id);
      res.json({ success: true });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to delete request' });
    }
  });

  app.get('/api/export/id-requests', requireAuth, async (req: AuthRequest, res) => {
    try {
      const requests = await getIdRequests();
      let csv = 'ID,Name,Email,Gender,Year,Role/Position,Skills,About/Description,Status,Created At\n';
      requests.forEach(req => {
        const escapeCsv = (val: any) => `"${String(val || '').replace(/"/g, '""')}"`;
        csv += `${escapeCsv(req.id)},${escapeCsv(req.name)},${escapeCsv(req.email)},${escapeCsv(req.gender)},${escapeCsv(req.year)},${escapeCsv(req.role)},${escapeCsv(req.skills)},${escapeCsv(req.description)},${escapeCsv(req.status)},${escapeCsv(req.createdAt)}\n`;
      });
      res.header('Content-Type', 'text/csv');
      res.attachment('id-requests.csv');
      return res.send(csv);
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message || 'Failed to export requests' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
