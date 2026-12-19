#!/bin/bash
FILES="src/pages/Admin.tsx src/pages/Gallery.tsx"

for f in $FILES; do
    sed -i 's/bg-white/bg-dark-surface/g' $f
    sed -i 's/bg-gray-50/bg-dark-bg/g' $f
    sed -i 's/bg-gray-100/bg-dark-surface-2/g' $f
    sed -i 's/border-gray-200/border-dark-border/g' $f
    sed -i 's/border-gray-100/border-dark-border/g' $f
    sed -i 's/border-gray-300/border-dark-border/g' $f
    sed -i 's/text-gray-900/text-white/g' $f
    sed -i 's/text-gray-800/text-gray-200/g' $f
    sed -i 's/text-gray-700/text-gray-300/g' $f
    sed -i 's/text-gray-600/text-gray-400/g' $f
    sed -i 's/text-blue-600/text-gold/g' $f
    sed -i 's/text-blue-700/text-gold/g' $f
    sed -i 's/bg-blue-600/bg-gold/g' $f
    sed -i 's/bg-blue-50/bg-dark-surface-2/g' $f
    sed -i 's/hover:bg-blue-50/hover:bg-dark-surface-2/g' $f
    sed -i 's/hover:bg-blue-700/hover:bg-gold-hover/g' $f
    sed -i 's/text-indigo-600/text-gold/g' $f
    sed -i 's/text-indigo-700/text-gold/g' $f
    sed -i 's/bg-indigo-600/bg-gold/g' $f
    sed -i 's/bg-indigo-50/bg-dark-surface-2/g' $f
    sed -i 's/ring-blue-500/ring-gold/g' $f
    sed -i 's/border-blue-500/border-gold/g' $f
    sed -i 's/ring-blue-100/ring-gold\/20/g' $f
done
