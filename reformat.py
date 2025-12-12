#!/usr/bin/env python3
import re
import sys

def reformat_html_twig(input_file, output_file):
    """Reformate un fichier HTML/Twig avec indentation de 4 espaces"""
    
    with open(input_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    formatted = []
    indent = 0
    
    # Tags qui ouvrent un nouveau niveau d'indentation
    opening_tags = r'<(html|head|body|div|section|article|header|footer|nav|main|aside|figure|video|iframe|span|form|table|thead|tbody|tfoot|tr|th|td|ul|ol|li|h[1-6]|p|a|button|select|textarea|label|fieldset|legend|canvas|svg|g|defs|path|circle|rect|line|polygon|polyline|text|tspan|script|style|noscript|template|slot|details|summary|dialog|menu|menuitem|optgroup|option|datalist|output|progress|meter|time|mark|ruby|rt|rp|bdi|bdo|kbd|samp|var|sub|sup|i|b|u|s|small|strong|em|cite|q|dfn|abbr|data|code|pre|blockquote|address|dl|dt|dd|figcaption|caption|colgroup)\s'
    
    # Tags auto-fermants
    self_closing = r'<(img|br|hr|input|link|meta|source|param|area|base|col|embed|keygen|track|wbr)\s'
    
    for line in lines:
        stripped = line.strip()
        
        # Ligne vide
        if not stripped:
            formatted.append('')
            continue
        
        # Diminuer l'indentation pour les balises fermantes
        if stripped.startswith('</') and not stripped.startswith('<!--'):
            indent = max(0, indent - 1)
        
        # Ajouter la ligne avec l'indentation
        formatted.append('    ' * indent + stripped)
        
        # Augmenter l'indentation pour les balises ouvrantes
        if '<' in stripped and not stripped.startswith('</') and not stripped.startswith('<!--'):
            # Vérifier si c'est une balise auto-fermante
            if re.search(self_closing, stripped, re.I):
                continue
            
            # Vérifier si c'est une balise qui se ferme sur la même ligne
            if stripped.endswith('/>'):
                continue
            
            # Vérifier si c'est un élément complet sur une ligne (ex: <p>text</p>)
            if stripped.count('<') == stripped.count('>') and '</' in stripped:
                continue
            
            # Si c'est une balise ouvrante reconnue, augmenter l'indentation
            if re.search(opening_tags, stripped, re.I):
                indent += 1
    
    # Écrire le fichier formaté
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write('\n'.join(formatted))
    
    print(f"✓ Fichier reformaté avec succès: {output_file}")
    print(f"  {len(lines)} lignes traitées")

if __name__ == '__main__':
    input_file = 'index.html.twig'
    output_file = 'index.html.twig.formatted'
    
    try:
        reformat_html_twig(input_file, output_file)
    except Exception as e:
        print(f"✗ Erreur: {e}", file=sys.stderr)
        sys.exit(1)

