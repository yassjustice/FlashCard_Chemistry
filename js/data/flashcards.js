/* ========================================
   FLASHCARD DATA - ISOMÉRISATION
   Complete visual flashcards with SVG diagrams
   ======================================== */

const flashcardData = [
    // ========================================
    // ÉNANTIOMÉRIE (L/D) - 8 cards
    // ========================================
    {
        id: "enan-01",
        category: "enantiomerie",
        type: "definition",
        front: {
            title: "Énantiomérie (L ; D)",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- Mirror line -->
                    <line x1="250" y1="20" x2="250" y2="230" class="mirror-line"/>
                    <text x="250" y="15" text-anchor="middle" class="mol-sublabel">Miroir</text>
                    
                    <!-- L-isomer (left) -->
                    <g transform="translate(80, 125)">
                        <!-- Central carbon -->
                        <circle cx="0" cy="0" r="20" class="chiral-center"/>
                        <text x="0" y="6" text-anchor="middle" class="atom" fill="white" font-size="14">C*</text>
                        
                        <!-- Bonds and groups -->
                        <line x1="0" y1="-20" x2="0" y2="-60" class="bond"/>
                        <text x="0" y="-70" text-anchor="middle" class="atom atom-H">H</text>
                        
                        <line x1="20" y1="0" x2="60" y2="0" class="bond"/>
                        <text x="75" y="5" text-anchor="middle" class="atom atom-O">OH</text>
                        
                        <line x1="0" y1="20" x2="0" y2="60" class="bond"/>
                        <text x="0" y="80" text-anchor="middle" class="atom" fill="#94a3b8">CH₃</text>
                        
                        <line x1="-20" y1="0" x2="-60" y2="0" class="bond"/>
                        <text x="-75" y="5" text-anchor="middle" class="atom" fill="#94a3b8">R</text>
                    </g>
                    <text x="80" y="220" text-anchor="middle" class="config-label config-L">L</text>
                    
                    <!-- D-isomer (right) - mirror image -->
                    <g transform="translate(420, 125)">
                        <!-- Central carbon -->
                        <circle cx="0" cy="0" r="20" class="chiral-center"/>
                        <text x="0" y="6" text-anchor="middle" class="atom" fill="white" font-size="14">C*</text>
                        
                        <!-- Bonds and groups (mirrored) -->
                        <line x1="0" y1="-20" x2="0" y2="-60" class="bond"/>
                        <text x="0" y="-70" text-anchor="middle" class="atom atom-H">H</text>
                        
                        <line x1="-20" y1="0" x2="-60" y2="0" class="bond"/>
                        <text x="-75" y="5" text-anchor="middle" class="atom atom-O">OH</text>
                        
                        <line x1="0" y1="20" x2="0" y2="60" class="bond"/>
                        <text x="0" y="80" text-anchor="middle" class="atom" fill="#94a3b8">CH₃</text>
                        
                        <line x1="20" y1="0" x2="60" y2="0" class="bond"/>
                        <text x="75" y="5" text-anchor="middle" class="atom" fill="#94a3b8">R</text>
                    </g>
                    <text x="420" y="220" text-anchor="middle" class="config-label config-D">D</text>
                    
                    <!-- Mirror reflection arrows -->
                    <path d="M 170 60 Q 250 40 330 60" fill="none" stroke="#8b5cf6" stroke-width="2" stroke-dasharray="4"/>
                    <polygon points="330,55 340,60 330,65" fill="#8b5cf6"/>
                </svg>
            `
        },
        back: {
            definition: "Isomères qui sont l'image l'un de l'autre dans un miroir mais NON SUPERPOSABLES",
            details: [
                "Même groupe fonctionnel",
                "Un est l'image de l'autre dans un miroir",
                "<span class='highlight'>Ils ne sont pas superposables</span>",
                "Notations: L (lévogyre) / D (dextrogyre)"
            ],
            example: {
                title: "Exemple classique",
                text: "L-Alanine et D-Alanine, L-Glucose et D-Glucose"
            },
            mnemonic: {
                title: "🧠 Astuce mémorisation",
                text: "Comme vos MAINS 🙌 - Elles sont images miroir mais impossibles à superposer!"
            }
        }
    },
    {
        id: "enan-02",
        category: "enantiomerie",
        type: "visual",
        front: {
            title: "Énantiomérie - Analogie des Mains",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- Left hand -->
                    <g transform="translate(100, 125)">
                        <text x="0" y="-80" text-anchor="middle" class="mol-label">Main Gauche</text>
                        <text x="0" y="0" text-anchor="middle" font-size="80">🤚</text>
                        <text x="0" y="70" text-anchor="middle" class="config-label config-L">L</text>
                    </g>
                    
                    <!-- Mirror -->
                    <line x1="250" y1="20" x2="250" y2="230" class="mirror-line"/>
                    <rect x="245" y="40" width="10" height="170" fill="rgba(139,92,246,0.1)" rx="5"/>
                    
                    <!-- Right hand -->
                    <g transform="translate(400, 125)">
                        <text x="0" y="-80" text-anchor="middle" class="mol-label">Main Droite</text>
                        <text x="0" y="0" text-anchor="middle" font-size="80" transform="scale(-1,1) translate(-800,0)">🤚</text>
                        <text x="0" y="70" text-anchor="middle" class="config-label config-D">D</text>
                    </g>
                    
                    <!-- Non-superposable indicator -->
                    <g transform="translate(250, 230)">
                        <text x="0" y="10" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="bold">
                            ≠ NON SUPERPOSABLES
                        </text>
                    </g>
                </svg>
            `
        },
        back: {
            definition: "L'analogie des mains illustre parfaitement l'énantiomérie",
            details: [
                "Vos deux mains sont images miroir l'une de l'autre",
                "Impossible de les superposer parfaitement",
                "C'est exactement le cas des énantiomères!",
                "Cette propriété s'appelle la CHIRALITÉ"
            ],
            example: {
                title: "En pratique",
                text: "Un gant gauche ne va pas sur une main droite - même principe!"
            },
            mnemonic: {
                title: "🧠 Retenir",
                text: "Chiral vient du grec 'kheir' = main. La chiralité = propriété d'avoir des mains!"
            }
        }
    },
    {
        id: "enan-03",
        category: "enantiomerie",
        type: "quiz-prep",
        front: {
            title: "C* - Le Carbone Asymétrique",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- Central carbon with 4 different groups -->
                    <g transform="translate(250, 125)">
                        <!-- Chiral center -->
                        <circle cx="0" cy="0" r="30" class="chiral-center"/>
                        <text x="0" y="8" text-anchor="middle" fill="white" font-size="18" font-weight="bold">C*</text>
                        
                        <!-- 4 Different substituents -->
                        <!-- Group 1 - Top -->
                        <line x1="0" y1="-30" x2="0" y2="-70" class="bond"/>
                        <circle cx="0" cy="-85" r="15" fill="#ef4444"/>
                        <text x="0" y="-80" text-anchor="middle" fill="white" font-size="12">A</text>
                        
                        <!-- Group 2 - Right -->
                        <line x1="30" y1="0" x2="70" y2="0" class="bond"/>
                        <circle cx="85" cy="0" r="15" fill="#3b82f6"/>
                        <text x="85" y="5" text-anchor="middle" fill="white" font-size="12">B</text>
                        
                        <!-- Group 3 - Bottom -->
                        <line x1="0" y1="30" x2="0" y2="70" class="bond"/>
                        <circle cx="0" cy="85" r="15" fill="#22c55e"/>
                        <text x="0" y="90" text-anchor="middle" fill="white" font-size="12">C</text>
                        
                        <!-- Group 4 - Left -->
                        <line x1="-30" y1="0" x2="-70" y2="0" class="bond"/>
                        <circle cx="-85" cy="0" r="15" fill="#f59e0b"/>
                        <text x="-85" y="5" text-anchor="middle" fill="white" font-size="12">D</text>
                    </g>
                    
                    <!-- Labels -->
                    <text x="250" y="30" text-anchor="middle" class="mol-label">Carbone Asymétrique</text>
                    <text x="250" y="230" text-anchor="middle" fill="#94a3b8" font-size="14">
                        4 substituants DIFFÉRENTS → C* (chiral)
                    </text>
                </svg>
            `
        },
        back: {
            definition: "Un carbone asymétrique (C*) porte 4 substituants DIFFÉRENTS",
            details: [
                "Aussi appelé centre chiral ou stéréocentre",
                "Condition: 4 groupes tous différents attachés",
                "C'est lui qui crée la chiralité de la molécule",
                "Un C* = possibilité d'avoir des énantiomères"
            ],
            example: {
                title: "Exemples de C*",
                text: "Dans l'alanine: le carbone α porte -H, -NH₂, -COOH, -CH₃ (tous différents!)"
            },
            mnemonic: {
                title: "🧠 Vérification rapide",
                text: "Comptez les groupes sur le C: s'il y en a 4 DIFFÉRENTS → C'est un C*!"
            }
        }
    },
    {
        id: "enan-04",
        category: "enantiomerie",
        type: "application",
        front: {
            title: "Importance Biologique",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <!-- Receptor illustration -->
                    <g transform="translate(250, 140)">
                        <!-- Receptor pocket -->
                        <path d="M -100 -60 Q -120 0 -100 60 L 100 60 Q 120 0 100 -60 Z" 
                              fill="rgba(139,92,246,0.2)" stroke="#8b5cf6" stroke-width="2"/>
                        <text x="0" y="90" text-anchor="middle" fill="#8b5cf6" font-size="14">Récepteur biologique</text>
                        
                        <!-- L-isomer (fits) -->
                        <g transform="translate(-60, 0)">
                            <polygon points="0,-40 30,0 0,40 -30,0" fill="#22c55e" stroke="#16a34a" stroke-width="2"/>
                            <text x="0" y="5" text-anchor="middle" fill="white" font-size="12">L</text>
                        </g>
                        <text x="-60" y="-60" text-anchor="middle" fill="#22c55e" font-size="12">✓ S'adapte</text>
                        
                        <!-- D-isomer (doesn't fit) - shown offset -->
                        <g transform="translate(150, 0)">
                            <polygon points="0,-40 -30,0 0,40 30,0" fill="#ef4444" stroke="#dc2626" stroke-width="2"/>
                            <text x="0" y="5" text-anchor="middle" fill="white" font-size="12">D</text>
                        </g>
                        <text x="150" y="-60" text-anchor="middle" fill="#ef4444" font-size="12">✗ Ne s'adapte pas</text>
                    </g>
                    
                    <!-- Title -->
                    <text x="250" y="30" text-anchor="middle" class="mol-label">Reconnaissance Chirale</text>
                </svg>
            `
        },
        back: {
            definition: "Les énantiomères ont des effets biologiques DIFFÉRENTS!",
            details: [
                "Les récepteurs biologiques sont chiraux",
                "Ils reconnaissent UN SEUL énantiomère",
                "Comme une clé dans une serrure",
                "<span class='highlight'>Conséquences médicales importantes!</span>"
            ],
            example: {
                title: "⚠️ Cas célèbre: Thalidomide",
                text: "L-thalidomide: sédatif efficace. D-thalidomide: tératogène (malformations). Même molécule, effets opposés!"
            },
            mnemonic: {
                title: "🧠 Retenir",
                text: "L'énantiomère, c'est comme une clé: la bonne main ouvre, l'autre non!"
            }
        }
    },
    
    // ========================================
    // TAUTOMÉRIE - 6 cards
    // ========================================
    {
        id: "taut-01",
        category: "tautomerie",
        type: "definition",
        front: {
            title: "Tautomérie",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- Keto form -->
                    <g transform="translate(120, 125)">
                        <text x="0" y="-80" text-anchor="middle" class="mol-label">Forme Céto</text>
                        
                        <!-- C=O -->
                        <text x="-30" y="0" text-anchor="middle" class="atom" fill="#94a3b8" font-size="16">R</text>
                        <line x1="-15" y1="0" x2="15" y2="0" class="bond"/>
                        <text x="30" y="5" text-anchor="middle" class="atom" fill="#374151" font-size="18">C</text>
                        <line x1="40" y1="-5" x2="60" y2="-25" class="bond"/>
                        <line x1="45" y1="-10" x2="65" y2="-30" class="bond"/>
                        <text x="75" y="-35" text-anchor="middle" class="atom atom-O" font-size="18">O</text>
                        
                        <!-- CH2 -->
                        <line x1="40" y1="5" x2="60" y2="25" class="bond"/>
                        <text x="75" y="35" text-anchor="middle" class="atom" fill="#374151" font-size="16">CH₂</text>
                        <line x1="90" y1="30" x2="120" y2="30" class="bond"/>
                        <text x="135" y="35" text-anchor="middle" class="atom" fill="#94a3b8" font-size="16">R'</text>
                    </g>
                    
                    <!-- Equilibrium arrows -->
                    <g transform="translate(250, 125)">
                        <line x1="-30" y1="-8" x2="30" y2="-8" stroke="#06b6d4" stroke-width="2"/>
                        <polygon points="30,-8 22,-4 22,-12" fill="#06b6d4"/>
                        <line x1="30" y1="8" x2="-30" y2="8" stroke="#06b6d4" stroke-width="2"/>
                        <polygon points="-30,8 -22,4 -22,12" fill="#06b6d4"/>
                        <text x="0" y="35" text-anchor="middle" fill="#06b6d4" font-size="12">H⁺ migre</text>
                    </g>
                    
                    <!-- Enol form -->
                    <g transform="translate(380, 125)">
                        <text x="0" y="-80" text-anchor="middle" class="mol-label">Forme Énol</text>
                        
                        <!-- C=C-OH -->
                        <text x="-60" y="0" text-anchor="middle" class="atom" fill="#94a3b8" font-size="16">R</text>
                        <line x1="-45" y1="0" x2="-15" y2="0" class="bond"/>
                        <text x="0" y="5" text-anchor="middle" class="atom" fill="#374151" font-size="18">C</text>
                        
                        <!-- OH on top -->
                        <line x1="5" y1="-10" x2="20" y2="-35" class="bond"/>
                        <text x="30" y="-45" text-anchor="middle" class="atom atom-O" font-size="16">OH</text>
                        
                        <!-- Double bond to CH -->
                        <line x1="10" y1="5" x2="40" y2="5" class="bond"/>
                        <line x1="10" y1="12" x2="40" y2="12" class="bond"/>
                        <text x="55" y="10" text-anchor="middle" class="atom" fill="#374151" font-size="16">CH</text>
                        <line x1="70" y1="5" x2="100" y2="5" class="bond"/>
                        <text x="115" y="10" text-anchor="middle" class="atom" fill="#94a3b8" font-size="16">R'</text>
                    </g>
                    
                    <!-- Labels -->
                    <text x="120" y="220" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">C=O</text>
                    <text x="380" y="220" text-anchor="middle" fill="#22c55e" font-size="14" font-weight="bold">C=C + OH</text>
                </svg>
            `
        },
        back: {
            definition: "Isomères avec la MÊME formule brute mais des GROUPES FONCTIONNELS DIFFÉRENTS",
            details: [
                "Même formule brute (même atomes)",
                "<span class='highlight'>Ils diffèrent dans leur groupe fonctionnel</span>",
                "Interconversion par migration d'un proton H⁺",
                "Équilibre dynamique céto ⇌ énol"
            ],
            example: {
                title: "Équilibre céto-énolique",
                text: "Acétone (cétone) ⇌ Prop-1-èn-2-ol (énol). Même formule C₃H₆O!"
            },
            mnemonic: {
                title: "🧠 Astuce",
                text: "TAUTO = même formule, grp fonctionnel TRANSFORMÉ. Le H⁺ voyage!"
            }
        }
    },
    {
        id: "taut-02",
        category: "tautomerie",
        type: "visual",
        front: {
            title: "Migration du Proton H⁺",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- Animation path for proton -->
                    <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                            <polygon points="0 0, 10 3.5, 0 7" fill="#ec4899"/>
                        </marker>
                    </defs>
                    
                    <!-- Before state -->
                    <g transform="translate(125, 100)">
                        <text x="0" y="-60" text-anchor="middle" class="mol-label">Avant</text>
                        <!-- O with lone pairs -->
                        <circle cx="0" cy="-30" r="18" fill="none" stroke="#ef4444" stroke-width="2"/>
                        <text x="0" y="-25" text-anchor="middle" class="atom atom-O" font-size="16">O</text>
                        <line x1="0" y1="-12" x2="0" y2="10" class="bond"/>
                        <line x1="-5" y1="-12" x2="-5" y2="10" class="bond"/>
                        
                        <!-- C -->
                        <text x="0" y="30" text-anchor="middle" fill="#374151" font-size="16">C</text>
                        <line x1="0" y1="40" x2="0" y2="70" class="bond"/>
                        
                        <!-- CH2 with H highlighted -->
                        <text x="0" y="90" text-anchor="middle" fill="#374151" font-size="14">CH₂</text>
                        <circle cx="25" cy="82" r="12" fill="#ec4899"/>
                        <text x="25" y="87" text-anchor="middle" fill="white" font-size="12" font-weight="bold">H</text>
                    </g>
                    
                    <!-- Arrow showing H migration -->
                    <path d="M 175 100 C 200 50 300 50 325 100" 
                          fill="none" stroke="#ec4899" stroke-width="3" 
                          marker-end="url(#arrowhead)" stroke-dasharray="5,5">
                        <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite"/>
                    </path>
                    <text x="250" y="40" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">H⁺ migre!</text>
                    
                    <!-- After state -->
                    <g transform="translate(375, 100)">
                        <text x="0" y="-60" text-anchor="middle" class="mol-label">Après</text>
                        <!-- OH -->
                        <circle cx="25" cy="-30" r="12" fill="#ec4899"/>
                        <text x="25" y="-25" text-anchor="middle" fill="white" font-size="12" font-weight="bold">H</text>
                        <circle cx="0" cy="-30" r="18" fill="none" stroke="#ef4444" stroke-width="2"/>
                        <text x="0" y="-25" text-anchor="middle" class="atom atom-O" font-size="14">O</text>
                        <line x1="0" y1="-12" x2="0" y2="10" class="bond"/>
                        
                        <!-- C -->
                        <text x="0" y="30" text-anchor="middle" fill="#374151" font-size="16">C</text>
                        <line x1="0" y1="40" x2="0" y2="70" class="bond"/>
                        <line x1="5" y1="40" x2="5" y2="70" class="bond"/>
                        
                        <!-- CH -->
                        <text x="0" y="90" text-anchor="middle" fill="#374151" font-size="14">CH</text>
                    </g>
                    
                    <!-- Labels -->
                    <text x="125" y="180" text-anchor="middle" fill="#f59e0b" font-size="12">Cétone (C=O)</text>
                    <text x="375" y="180" text-anchor="middle" fill="#22c55e" font-size="12">Énol (C=C-OH)</text>
                    
                    <!-- Key point -->
                    <rect x="100" y="200" width="300" height="35" rx="10" fill="rgba(6,182,212,0.2)"/>
                    <text x="250" y="223" text-anchor="middle" fill="#06b6d4" font-size="13">
                        Le H⁺ passe du C vers l'O (ou inverse)
                    </text>
                </svg>
            `
        },
        back: {
            definition: "Le mécanisme de la tautomérie implique le déplacement d'un proton H⁺",
            details: [
                "Le H⁺ migre d'un atome à un autre",
                "Généralement: du carbone vers l'oxygène (ou N)",
                "Accompagné d'un réarrangement des liaisons",
                "Équilibre réversible et rapide"
            ],
            example: {
                title: "Direction de l'équilibre",
                text: "En général, la forme céto est favorisée (>99%). Mais dans certains cas (β-dicétones), l'énol domine."
            },
            mnemonic: {
                title: "🧠 Visualiser",
                text: "Le H⁺ fait du 'saut' entre O et C, les liaisons se réarrangent comme une balançoire!"
            }
        }
    },
    {
        id: "taut-03",
        category: "tautomerie",
        type: "comparison",
        front: {
            title: "Céto vs Énol - Différences Clés",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <!-- Keto box -->
                    <rect x="30" y="40" width="200" height="200" rx="15" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="2"/>
                    <text x="130" y="70" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">CÉTO</text>
                    
                    <g transform="translate(130, 130)">
                        <text x="-40" y="0" text-anchor="middle" fill="#94a3b8" font-size="14">R—</text>
                        <text x="0" y="5" text-anchor="middle" fill="#374151" font-size="18" font-weight="bold">C</text>
                        <line x1="10" y1="-5" x2="25" y2="-20" class="bond"/>
                        <line x1="15" y1="-10" x2="30" y2="-25" class="bond"/>
                        <text x="40" y="-30" text-anchor="middle" fill="#ef4444" font-size="18" font-weight="bold">O</text>
                        <line x1="10" y1="10" x2="30" y2="30" class="bond"/>
                        <text x="45" y="40" text-anchor="middle" fill="#94a3b8" font-size="14">—R'</text>
                    </g>
                    
                    <text x="130" y="200" text-anchor="middle" fill="#f59e0b" font-size="13">Double liaison C=O</text>
                    <text x="130" y="220" text-anchor="middle" fill="#94a3b8" font-size="12">Groupe carbonyle</text>
                    
                    <!-- Enol box -->
                    <rect x="270" y="40" width="200" height="200" rx="15" fill="rgba(34,197,94,0.1)" stroke="#22c55e" stroke-width="2"/>
                    <text x="370" y="70" text-anchor="middle" fill="#22c55e" font-size="16" font-weight="bold">ÉNOL</text>
                    
                    <g transform="translate(370, 130)">
                        <text x="-50" y="0" text-anchor="middle" fill="#94a3b8" font-size="14">R—</text>
                        <text x="-20" y="5" text-anchor="middle" fill="#374151" font-size="18" font-weight="bold">C</text>
                        <line x1="-10" y1="-5" x2="5" y2="-20" class="bond"/>
                        <text x="15" y="-25" text-anchor="middle" fill="#ef4444" font-size="14">O</text>
                        <text x="35" y="-25" text-anchor="middle" fill="#9ca3af" font-size="14">H</text>
                        <line x1="-5" y1="10" x2="20" y2="10" class="bond"/>
                        <line x1="-5" y1="17" x2="20" y2="17" class="bond"/>
                        <text x="35" y="20" text-anchor="middle" fill="#374151" font-size="16">C</text>
                        <line x1="50" y1="15" x2="70" y2="15" class="bond"/>
                        <text x="85" y="20" text-anchor="middle" fill="#94a3b8" font-size="14">—R'</text>
                    </g>
                    
                    <text x="370" y="200" text-anchor="middle" fill="#22c55e" font-size="13">Double liaison C=C</text>
                    <text x="370" y="220" text-anchor="middle" fill="#94a3b8" font-size="12">+ Groupe hydroxyle OH</text>
                    
                    <!-- VS in middle -->
                    <circle cx="250" cy="140" r="25" fill="#1e293b" stroke="#06b6d4" stroke-width="2"/>
                    <text x="250" y="147" text-anchor="middle" fill="#06b6d4" font-size="16" font-weight="bold">VS</text>
                </svg>
            `
        },
        back: {
            definition: "Les tautomères céto et énol ont des propriétés chimiques différentes",
            details: [
                "CÉTO: contient C=O (carbonyle)",
                "ÉNOL: contient C=C + OH (alcool vinylique)",
                "Réactivité très différente!",
                "L'énol est plus réactif (nucléophile)"
            ],
            example: {
                title: "Applications",
                text: "La forme énol participe aux réactions d'aldolisation. Les β-dicétones forment des énols stables (liaison H intramoléculaire)."
            },
            mnemonic: {
                title: "🧠 Nom = Structure",
                text: "ÉN-OL = alcÈNe + alcOL. Le nom dit tout!"
            }
        }
    },

    // ========================================
    // ÉPIMÉRIE (1 C*) - 6 cards
    // ========================================
    {
        id: "epim-01",
        category: "epimerie",
        type: "definition",
        front: {
            title: "Épimérie (1 C*)",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- Title -->
                    <text x="250" y="30" text-anchor="middle" class="mol-label">Épimères: différence sur UN SEUL C*</text>
                    
                    <!-- Molecule 1 -->
                    <g transform="translate(125, 140)">
                        <text x="0" y="-90" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">Épimère A</text>
                        
                        <!-- Chain of carbons with one C* highlighted -->
                        <rect x="-80" y="-25" width="30" height="30" rx="5" fill="#334155"/>
                        <text x="-65" y="-5" text-anchor="middle" fill="white" font-size="12">C1</text>
                        
                        <line x1="-50" y1="-10" x2="-30" y2="-10" class="bond"/>
                        
                        <!-- THE C* that differs - highlighted -->
                        <rect x="-30" y="-25" width="30" height="30" rx="5" class="chiral-center"/>
                        <text x="-15" y="-5" text-anchor="middle" fill="white" font-size="12" font-weight="bold">C2*</text>
                        <circle cx="-15" cy="-10" r="22" class="highlight-circle"/>
                        
                        <!-- OH pointing UP -->
                        <line x1="-15" y1="-25" x2="-15" y2="-55" class="bond"/>
                        <text x="-15" y="-65" text-anchor="middle" fill="#ef4444" font-size="14">OH</text>
                        <text x="5" y="-55" fill="#22c55e" font-size="10">↑</text>
                        
                        <line x1="0" y1="-10" x2="20" y2="-10" class="bond"/>
                        
                        <rect x="20" y="-25" width="30" height="30" rx="5" fill="#334155"/>
                        <text x="35" y="-5" text-anchor="middle" fill="white" font-size="12">C3</text>
                        
                        <line x1="50" y1="-10" x2="70" y2="-10" class="bond"/>
                        <text x="85" y="-5" text-anchor="middle" fill="#94a3b8" font-size="12">...</text>
                    </g>
                    
                    <!-- Arrow between -->
                    <g transform="translate(250, 140)">
                        <text x="0" y="-40" text-anchor="middle" fill="#f59e0b" font-size="20">⇌</text>
                        <text x="0" y="-20" text-anchor="middle" fill="#94a3b8" font-size="10">épimères</text>
                    </g>
                    
                    <!-- Molecule 2 -->
                    <g transform="translate(375, 140)">
                        <text x="0" y="-90" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="bold">Épimère B</text>
                        
                        <rect x="-80" y="-25" width="30" height="30" rx="5" fill="#334155"/>
                        <text x="-65" y="-5" text-anchor="middle" fill="white" font-size="12">C1</text>
                        
                        <line x1="-50" y1="-10" x2="-30" y2="-10" class="bond"/>
                        
                        <!-- THE C* that differs -->
                        <rect x="-30" y="-25" width="30" height="30" rx="5" class="chiral-center"/>
                        <text x="-15" y="-5" text-anchor="middle" fill="white" font-size="12" font-weight="bold">C2*</text>
                        <circle cx="-15" cy="-10" r="22" class="highlight-circle"/>
                        
                        <!-- OH pointing DOWN -->
                        <line x1="-15" y1="5" x2="-15" y2="35" class="bond"/>
                        <text x="-15" y="50" text-anchor="middle" fill="#ef4444" font-size="14">OH</text>
                        <text x="5" y="35" fill="#ef4444" font-size="10">↓</text>
                        
                        <line x1="0" y1="-10" x2="20" y2="-10" class="bond"/>
                        
                        <rect x="20" y="-25" width="30" height="30" rx="5" fill="#334155"/>
                        <text x="35" y="-5" text-anchor="middle" fill="white" font-size="12">C3</text>
                        
                        <line x1="50" y1="-10" x2="70" y2="-10" class="bond"/>
                        <text x="85" y="-5" text-anchor="middle" fill="#94a3b8" font-size="12">...</text>
                    </g>
                    
                    <!-- Key point -->
                    <rect x="100" y="190" width="300" height="40" rx="10" fill="rgba(245,158,11,0.15)"/>
                    <text x="250" y="210" text-anchor="middle" fill="#f59e0b" font-size="13">
                        SEUL le C2* a une configuration différente
                    </text>
                    <text x="250" y="225" text-anchor="middle" fill="#94a3b8" font-size="11">
                        Tous les autres C* sont IDENTIQUES
                    </text>
                </svg>
            `
        },
        back: {
            definition: "Épimères: isomères qui diffèrent UNIQUEMENT par la configuration d'UN SEUL carbone asymétrique",
            details: [
                "Même formule brute",
                "Même groupe fonctionnel",
                "<span class='highlight'>Diffèrent UNIQUEMENT dans UN seul C*</span>",
                "Tous les autres stéréocentres sont identiques"
            ],
            example: {
                title: "Exemple classique: Sucres",
                text: "D-Glucose et D-Mannose sont épimères en C2. D-Glucose et D-Galactose sont épimères en C4."
            },
            mnemonic: {
                title: "🧠 Astuce",
                text: "ÉPI = 1 seul. Un épimère = UNE seule différence sur UN seul C*!"
            }
        }
    },
    {
        id: "epim-02",
        category: "epimerie",
        type: "visual",
        front: {
            title: "Glucose vs Mannose (Épimères en C2)",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <!-- D-Glucose Fischer projection -->
                    <g transform="translate(130, 150)">
                        <text x="0" y="-110" text-anchor="middle" fill="#3b82f6" font-size="14" font-weight="bold">D-Glucose</text>
                        
                        <!-- C1 CHO -->
                        <text x="0" y="-80" text-anchor="middle" fill="#374151" font-size="12">CHO</text>
                        <line x1="0" y1="-70" x2="0" y2="-55" class="bond"/>
                        
                        <!-- C2 - THE DIFFERENCE -->
                        <circle cx="0" cy="-45" r="18" class="chiral-center"/>
                        <text x="0" y="-40" text-anchor="middle" fill="white" font-size="10" font-weight="bold">2</text>
                        <line x1="-18" y1="-45" x2="-40" y2="-45" class="bond"/>
                        <text x="-50" y="-40" text-anchor="end" fill="#ef4444" font-size="11">HO</text>
                        <line x1="18" y1="-45" x2="40" y2="-45" class="bond"/>
                        <text x="50" y="-40" text-anchor="start" fill="#9ca3af" font-size="11">H</text>
                        
                        <line x1="0" y1="-27" x2="0" y2="-12" class="bond"/>
                        
                        <!-- C3 -->
                        <rect x="-8" y="-12" width="16" height="16" rx="3" fill="#334155"/>
                        <text x="0" y="0" text-anchor="middle" fill="white" font-size="10">3</text>
                        <line x1="-8" y1="-4" x2="-30" y2="-4" class="bond"/>
                        <text x="-40" y="0" text-anchor="end" fill="#9ca3af" font-size="11">H</text>
                        <line x1="8" y1="-4" x2="30" y2="-4" class="bond"/>
                        <text x="40" y="0" text-anchor="start" fill="#ef4444" font-size="11">OH</text>
                        
                        <line x1="0" y1="4" x2="0" y2="19" class="bond"/>
                        
                        <!-- C4 -->
                        <rect x="-8" y="19" width="16" height="16" rx="3" fill="#334155"/>
                        <text x="0" y="31" text-anchor="middle" fill="white" font-size="10">4</text>
                        <line x1="-8" y1="27" x2="-30" y2="27" class="bond"/>
                        <text x="-40" y="31" text-anchor="end" fill="#9ca3af" font-size="11">H</text>
                        <line x1="8" y1="27" x2="30" y2="27" class="bond"/>
                        <text x="40" y="31" text-anchor="start" fill="#ef4444" font-size="11">OH</text>
                        
                        <line x1="0" y1="35" x2="0" y2="50" class="bond"/>
                        
                        <!-- C5 -->
                        <rect x="-8" y="50" width="16" height="16" rx="3" fill="#334155"/>
                        <text x="0" y="62" text-anchor="middle" fill="white" font-size="10">5</text>
                        
                        <line x1="0" y1="66" x2="0" y2="81" class="bond"/>
                        <text x="0" y="95" text-anchor="middle" fill="#374151" font-size="12">CH₂OH</text>
                    </g>
                    
                    <!-- Arrow -->
                    <g transform="translate(250, 140)">
                        <text x="0" y="-20" text-anchor="middle" fill="#f59e0b" font-size="12">Épimères</text>
                        <text x="0" y="0" text-anchor="middle" fill="#f59e0b" font-size="12">en C2</text>
                        <path d="M -30 20 L 30 20" stroke="#f59e0b" stroke-width="2"/>
                        <polygon points="30,20 22,15 22,25" fill="#f59e0b"/>
                        <polygon points="-30,20 -22,15 -22,25" fill="#f59e0b"/>
                    </g>
                    
                    <!-- D-Mannose Fischer projection -->
                    <g transform="translate(370, 150)">
                        <text x="0" y="-110" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">D-Mannose</text>
                        
                        <!-- C1 CHO -->
                        <text x="0" y="-80" text-anchor="middle" fill="#374151" font-size="12">CHO</text>
                        <line x1="0" y1="-70" x2="0" y2="-55" class="bond"/>
                        
                        <!-- C2 - THE DIFFERENCE (INVERTED!) -->
                        <circle cx="0" cy="-45" r="18" class="chiral-center"/>
                        <text x="0" y="-40" text-anchor="middle" fill="white" font-size="10" font-weight="bold">2</text>
                        <line x1="18" y1="-45" x2="40" y2="-45" class="bond"/>
                        <text x="50" y="-40" text-anchor="start" fill="#ef4444" font-size="11">HO</text>
                        <line x1="-18" y1="-45" x2="-40" y2="-45" class="bond"/>
                        <text x="-50" y="-40" text-anchor="end" fill="#9ca3af" font-size="11">H</text>
                        
                        <line x1="0" y1="-27" x2="0" y2="-12" class="bond"/>
                        
                        <!-- C3 (same) -->
                        <rect x="-8" y="-12" width="16" height="16" rx="3" fill="#334155"/>
                        <text x="0" y="0" text-anchor="middle" fill="white" font-size="10">3</text>
                        <line x1="-8" y1="-4" x2="-30" y2="-4" class="bond"/>
                        <text x="-40" y="0" text-anchor="end" fill="#9ca3af" font-size="11">H</text>
                        <line x1="8" y1="-4" x2="30" y2="-4" class="bond"/>
                        <text x="40" y="0" text-anchor="start" fill="#ef4444" font-size="11">OH</text>
                        
                        <line x1="0" y1="4" x2="0" y2="19" class="bond"/>
                        
                        <!-- C4 (same) -->
                        <rect x="-8" y="19" width="16" height="16" rx="3" fill="#334155"/>
                        <text x="0" y="31" text-anchor="middle" fill="white" font-size="10">4</text>
                        <line x1="-8" y1="27" x2="-30" y2="27" class="bond"/>
                        <text x="-40" y="31" text-anchor="end" fill="#9ca3af" font-size="11">H</text>
                        <line x1="8" y1="27" x2="30" y2="27" class="bond"/>
                        <text x="40" y="31" text-anchor="start" fill="#ef4444" font-size="11">OH</text>
                        
                        <line x1="0" y1="35" x2="0" y2="50" class="bond"/>
                        
                        <!-- C5 (same) -->
                        <rect x="-8" y="50" width="16" height="16" rx="3" fill="#334155"/>
                        <text x="0" y="62" text-anchor="middle" fill="white" font-size="10">5</text>
                        
                        <line x1="0" y1="66" x2="0" y2="81" class="bond"/>
                        <text x="0" y="95" text-anchor="middle" fill="#374151" font-size="12">CH₂OH</text>
                    </g>
                </svg>
            `
        },
        back: {
            definition: "D-Glucose et D-Mannose: épimères classiques différant UNIQUEMENT en C2",
            details: [
                "La position de OH et H sur C2 est inversée",
                "Tous les autres carbones (C3, C4, C5) sont IDENTIQUES",
                "Même formule: C₆H₁₂O₆",
                "Propriétés physiques et biologiques différentes"
            ],
            example: {
                title: "Autres épimères du glucose",
                text: "Glucose-Galactose: épimères en C4. Les trois sucres ont la même formule mais des propriétés différentes!"
            },
            mnemonic: {
                title: "🧠 Repérer les épimères",
                text: "Comparez carbone par carbone. Si UN SEUL C* diffère → épimères!"
            }
        }
    },

    // ========================================
    // DIASTÉRÉOISOMÉRIE (2+ C*) - 6 cards
    // ========================================
    {
        id: "diast-01",
        category: "diastereoisomerie",
        type: "definition",
        front: {
            title: "Diastéréoisomérie (2+ C*)",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <text x="250" y="25" text-anchor="middle" class="mol-label">Diastéréoisomères: AU MOINS 2 C* différents</text>
                    
                    <!-- Molecule 1 -->
                    <g transform="translate(130, 155)">
                        <text x="0" y="-100" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">Diastéréoisomère A</text>
                        
                        <!-- C1* -->
                        <circle cx="-50" cy="0" r="22" class="chiral-center"/>
                        <text x="-50" y="5" text-anchor="middle" fill="white" font-size="11" font-weight="bold">C1*</text>
                        <line x1="-50" y1="-22" x2="-50" y2="-50" class="bond"/>
                        <text x="-50" y="-60" text-anchor="middle" fill="#ef4444" font-size="12">OH↑</text>
                        <circle cx="-50" cy="0" r="28" stroke="#ef4444" stroke-width="2" fill="none" stroke-dasharray="4"/>
                        
                        <line x1="-28" y1="0" x2="-8" y2="0" class="bond"/>
                        
                        <!-- Middle C -->
                        <rect x="-8" y="-12" width="24" height="24" rx="4" fill="#334155"/>
                        <text x="4" y="5" text-anchor="middle" fill="white" font-size="11">C</text>
                        
                        <line x1="16" y1="0" x2="36" y2="0" class="bond"/>
                        
                        <!-- C2* -->
                        <circle cx="58" cy="0" r="22" class="chiral-center"/>
                        <text x="58" y="5" text-anchor="middle" fill="white" font-size="11" font-weight="bold">C2*</text>
                        <line x1="58" y1="-22" x2="58" y2="-50" class="bond"/>
                        <text x="58" y="-60" text-anchor="middle" fill="#ef4444" font-size="12">OH↑</text>
                        <circle cx="58" cy="0" r="28" stroke="#ef4444" stroke-width="2" fill="none" stroke-dasharray="4"/>
                        
                        <!-- Config labels -->
                        <text x="0" y="70" text-anchor="middle" fill="#94a3b8" font-size="11">Config: R, R</text>
                    </g>
                    
                    <!-- NOT EQUAL -->
                    <g transform="translate(250, 155)">
                        <text x="0" y="-30" text-anchor="middle" fill="#ef4444" font-size="24">≠</text>
                        <text x="0" y="0" text-anchor="middle" fill="#94a3b8" font-size="10">2+ C*</text>
                        <text x="0" y="15" text-anchor="middle" fill="#94a3b8" font-size="10">différents</text>
                    </g>
                    
                    <!-- Molecule 2 -->
                    <g transform="translate(370, 155)">
                        <text x="0" y="-100" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">Diastéréoisomère B</text>
                        
                        <!-- C1* - DIFFERENT -->
                        <circle cx="-50" cy="0" r="22" class="chiral-center"/>
                        <text x="-50" y="5" text-anchor="middle" fill="white" font-size="11" font-weight="bold">C1*</text>
                        <line x1="-50" y1="22" x2="-50" y2="50" class="bond"/>
                        <text x="-50" y="65" text-anchor="middle" fill="#3b82f6" font-size="12">OH↓</text>
                        <circle cx="-50" cy="0" r="28" stroke="#3b82f6" stroke-width="2" fill="none" stroke-dasharray="4"/>
                        
                        <line x1="-28" y1="0" x2="-8" y2="0" class="bond"/>
                        
                        <!-- Middle C -->
                        <rect x="-8" y="-12" width="24" height="24" rx="4" fill="#334155"/>
                        <text x="4" y="5" text-anchor="middle" fill="white" font-size="11">C</text>
                        
                        <line x1="16" y1="0" x2="36" y2="0" class="bond"/>
                        
                        <!-- C2* - DIFFERENT -->
                        <circle cx="58" cy="0" r="22" class="chiral-center"/>
                        <text x="58" y="5" text-anchor="middle" fill="white" font-size="11" font-weight="bold">C2*</text>
                        <line x1="58" y1="22" x2="58" y2="50" class="bond"/>
                        <text x="58" y="65" text-anchor="middle" fill="#3b82f6" font-size="12">OH↓</text>
                        <circle cx="58" cy="0" r="28" stroke="#3b82f6" stroke-width="2" fill="none" stroke-dasharray="4"/>
                        
                        <!-- Config labels -->
                        <text x="0" y="90" text-anchor="middle" fill="#94a3b8" font-size="11">Config: S, S</text>
                    </g>
                    
                    <!-- Key note -->
                    <rect x="80" y="230" width="340" height="35" rx="10" fill="rgba(239,68,68,0.15)"/>
                    <text x="250" y="252" text-anchor="middle" fill="#ef4444" font-size="12">
                        ⚠️ "AU MOINS" 2 C* diffèrent (peut être plus!)
                    </text>
                </svg>
            `
        },
        back: {
            definition: "Diastéréoisomères: stéréoisomères qui diffèrent par la configuration d'AU MOINS 2 carbones asymétriques",
            details: [
                "Même formule brute",
                "Même groupe fonctionnel",
                "<span class='highlight'>Diffèrent dans AU MOINS 2 C*</span>",
                "Ne sont PAS images miroir (≠ énantiomères)",
                "Note: \"au moins\" = peut être 2, 3, 4... C*"
            ],
            example: {
                title: "Exemple",
                text: "L'acide tartrique a 4 stéréoisomères: 2 paires d'énantiomères qui sont diastéréoisomères entre elles."
            },
            mnemonic: {
                title: "🧠 Différence avec épimérie",
                text: "Épimérie = 1 C* différent. Diastéréoisomérie = 2+ C* différents. Simple!"
            }
        }
    },
    {
        id: "diast-02",
        category: "diastereoisomerie",
        type: "comparison",
        front: {
            title: "Épimérie vs Diastéréoisomérie",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <!-- Epimerie box -->
                    <rect x="30" y="30" width="200" height="220" rx="15" fill="rgba(245,158,11,0.1)" stroke="#f59e0b" stroke-width="2"/>
                    <text x="130" y="60" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">ÉPIMÉRIE</text>
                    <text x="130" y="85" text-anchor="middle" fill="#f59e0b" font-size="13">1 C* différent</text>
                    
                    <g transform="translate(130, 160)">
                        <!-- 3 carbons, only middle one different -->
                        <circle cx="-50" cy="0" r="15" fill="#334155"/>
                        <text x="-50" y="5" text-anchor="middle" fill="white" font-size="10">C1*</text>
                        <text x="-50" y="-25" text-anchor="middle" fill="#22c55e" font-size="10">✓ même</text>
                        
                        <line x1="-35" y1="0" x2="-15" y2="0" class="bond"/>
                        
                        <circle cx="0" cy="0" r="18" class="chiral-center"/>
                        <text x="0" y="5" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C2*</text>
                        <text x="0" y="-28" text-anchor="middle" fill="#ef4444" font-size="10">✗ DIFF</text>
                        
                        <line x1="15" y1="0" x2="35" y2="0" class="bond"/>
                        
                        <circle cx="50" cy="0" r="15" fill="#334155"/>
                        <text x="50" y="5" text-anchor="middle" fill="white" font-size="10">C3*</text>
                        <text x="50" y="-25" text-anchor="middle" fill="#22c55e" font-size="10">✓ même</text>
                    </g>
                    
                    <text x="130" y="220" text-anchor="middle" fill="#94a3b8" font-size="11">1 seul C* change!</text>
                    
                    <!-- VS -->
                    <circle cx="250" cy="140" r="20" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                    <text x="250" y="145" text-anchor="middle" fill="#64748b" font-size="12" font-weight="bold">VS</text>
                    
                    <!-- Diastereoisomerie box -->
                    <rect x="270" y="30" width="200" height="220" rx="15" fill="rgba(239,68,68,0.1)" stroke="#ef4444" stroke-width="2"/>
                    <text x="370" y="60" text-anchor="middle" fill="#ef4444" font-size="14" font-weight="bold">DIASTÉRÉO-</text>
                    <text x="370" y="78" text-anchor="middle" fill="#ef4444" font-size="14" font-weight="bold">ISOMÉRIE</text>
                    <text x="370" y="100" text-anchor="middle" fill="#ef4444" font-size="13">2+ C* différents</text>
                    
                    <g transform="translate(370, 160)">
                        <!-- 3 carbons, 2 different -->
                        <circle cx="-50" cy="0" r="18" class="chiral-center"/>
                        <text x="-50" y="5" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C1*</text>
                        <text x="-50" y="-28" text-anchor="middle" fill="#ef4444" font-size="10">✗ DIFF</text>
                        
                        <line x1="-32" y1="0" x2="-18" y2="0" class="bond"/>
                        
                        <circle cx="0" cy="0" r="18" class="chiral-center"/>
                        <text x="0" y="5" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C2*</text>
                        <text x="0" y="-28" text-anchor="middle" fill="#ef4444" font-size="10">✗ DIFF</text>
                        
                        <line x1="18" y1="0" x2="32" y2="0" class="bond"/>
                        
                        <circle cx="50" cy="0" r="15" fill="#334155"/>
                        <text x="50" y="5" text-anchor="middle" fill="white" font-size="10">C3*</text>
                        <text x="50" y="-25" text-anchor="middle" fill="#22c55e" font-size="10">✓ même</text>
                    </g>
                    
                    <text x="370" y="220" text-anchor="middle" fill="#94a3b8" font-size="11">2+ C* changent!</text>
                </svg>
            `
        },
        back: {
            definition: "La différence clé: le NOMBRE de carbones asymétriques qui diffèrent",
            details: [
                "ÉPIMÉRIE: exactement 1 C* différent",
                "DIASTÉRÉOISOMÉRIE: 2 ou plus C* différents",
                "Les deux sont des diastéréoisomères (non images miroir)",
                "L'épimérie est un cas PARTICULIER"
            ],
            example: {
                title: "Relation hiérarchique",
                text: "Tous les épimères sont des diastéréoisomères, mais tous les diastéréoisomères ne sont pas des épimères!"
            },
            mnemonic: {
                title: "🧠 Retenir",
                text: "ÉPI = UN. DIASTÉRÉO = PLUSIEURS. Comptez les C* différents!"
            }
        }
    },

    // ========================================
    // ANOMÉRIE (α/β) - 6 cards
    // ========================================
    {
        id: "anom-01",
        category: "anomerie",
        type: "definition",
        front: {
            title: "Anomérie (α ; β)",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <text x="250" y="25" text-anchor="middle" class="mol-label">Anomères: configuration du carbone anomérique</text>
                    
                    <!-- Alpha anomer -->
                    <g transform="translate(130, 155)">
                        <text x="0" y="-95" text-anchor="middle" fill="#22c55e" font-size="15" font-weight="bold">α-D-Glucose</text>
                        
                        <!-- Haworth projection - hexagon -->
                        <polygon points="0,-50 43,-25 43,25 0,50 -43,25 -43,-25" 
                                 fill="rgba(34,197,94,0.1)" stroke="#64748b" stroke-width="2"/>
                        
                        <!-- Oxygen in ring -->
                        <circle cx="43" cy="0" r="12" fill="#ef4444"/>
                        <text x="43" y="5" text-anchor="middle" fill="white" font-size="11">O</text>
                        
                        <!-- C1 (anomeric carbon) - highlighted -->
                        <circle cx="0" cy="-50" r="15" fill="#22c55e"/>
                        <text x="0" y="-45" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C1</text>
                        
                        <!-- OH DOWN for alpha -->
                        <line x1="0" y1="-35" x2="0" y2="-10" stroke="#22c55e" stroke-width="2"/>
                        <circle cx="0" cy="-5" r="8" fill="#ef4444"/>
                        <text x="0" y="-2" text-anchor="middle" fill="white" font-size="8">OH</text>
                        <text x="25" y="-5" fill="#22c55e" font-size="14" font-weight="bold">↓ même côté</text>
                        
                        <!-- CH2OH on top -->
                        <line x1="-43" y1="-25" x2="-65" y2="-45" class="bond"/>
                        <text x="-75" y="-50" text-anchor="middle" fill="#374151" font-size="10">CH₂OH</text>
                        
                        <!-- Label -->
                        <text x="0" y="80" text-anchor="middle" fill="#22c55e" font-size="16" font-weight="bold">α</text>
                        <text x="0" y="100" text-anchor="middle" fill="#94a3b8" font-size="11">OH en bas (cis)</text>
                    </g>
                    
                    <!-- Arrow between -->
                    <g transform="translate(250, 155)">
                        <text x="0" y="-10" text-anchor="middle" fill="#64748b" font-size="18">⇌</text>
                        <text x="0" y="15" text-anchor="middle" fill="#94a3b8" font-size="10">mutarotation</text>
                    </g>
                    
                    <!-- Beta anomer -->
                    <g transform="translate(370, 155)">
                        <text x="0" y="-95" text-anchor="middle" fill="#ef4444" font-size="15" font-weight="bold">β-D-Glucose</text>
                        
                        <!-- Haworth projection - hexagon -->
                        <polygon points="0,-50 43,-25 43,25 0,50 -43,25 -43,-25" 
                                 fill="rgba(239,68,68,0.1)" stroke="#64748b" stroke-width="2"/>
                        
                        <!-- Oxygen in ring -->
                        <circle cx="43" cy="0" r="12" fill="#ef4444"/>
                        <text x="43" y="5" text-anchor="middle" fill="white" font-size="11">O</text>
                        
                        <!-- C1 (anomeric carbon) - highlighted -->
                        <circle cx="0" cy="-50" r="15" fill="#ef4444"/>
                        <text x="0" y="-45" text-anchor="middle" fill="white" font-size="10" font-weight="bold">C1</text>
                        
                        <!-- OH UP for beta -->
                        <line x1="0" y1="-65" x2="0" y2="-90" stroke="#ef4444" stroke-width="2"/>
                        <circle cx="0" cy="-95" r="8" fill="#ef4444"/>
                        <text x="0" y="-92" text-anchor="middle" fill="white" font-size="8">OH</text>
                        <text x="30" y="-85" fill="#ef4444" font-size="14" font-weight="bold">↑ côté opposé</text>
                        
                        <!-- CH2OH on top -->
                        <line x1="-43" y1="-25" x2="-65" y2="-45" class="bond"/>
                        <text x="-75" y="-50" text-anchor="middle" fill="#374151" font-size="10">CH₂OH</text>
                        
                        <!-- Label -->
                        <text x="0" y="80" text-anchor="middle" fill="#ef4444" font-size="16" font-weight="bold">β</text>
                        <text x="0" y="100" text-anchor="middle" fill="#94a3b8" font-size="11">OH en haut (trans)</text>
                    </g>
                </svg>
            `
        },
        back: {
            definition: "Anomères: épimères qui diffèrent UNIQUEMENT par la configuration du CARBONE ANOMÉRIQUE (C1)",
            details: [
                "Même groupe fonctionnel",
                "<span class='highlight'>Diffèrent dans la configuration du carbone anomérique</span>",
                "Position du OH sur C1: α (bas/cis) ou β (haut/trans)",
                "Se forment lors de la cyclisation des sucres"
            ],
            example: {
                title: "Mutarotation",
                text: "En solution, α et β-glucose s'interconvertissent jusqu'à l'équilibre (~36% α, ~64% β)."
            },
            mnemonic: {
                title: "🧠 α vs β",
                text: "α = OH en bAs (même côté que CH₂OH). β = OH en haut (côté opposé)!"
            }
        }
    },
    {
        id: "anom-02",
        category: "anomerie",
        type: "visual",
        front: {
            title: "Le Carbone Anomérique",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <text x="250" y="30" text-anchor="middle" class="mol-label">C1 = Carbone Anomérique (nouveau C* après cyclisation)</text>
                    
                    <!-- Open chain form -->
                    <g transform="translate(130, 160)">
                        <text x="0" y="-100" text-anchor="middle" fill="#3b82f6" font-size="13" font-weight="bold">Forme ouverte</text>
                        
                        <!-- CHO (aldehyde) -->
                        <rect x="-15" y="-70" width="30" height="25" rx="5" fill="#3b82f6"/>
                        <text x="0" y="-52" text-anchor="middle" fill="white" font-size="11">CHO</text>
                        <text x="35" y="-55" fill="#3b82f6" font-size="10">← aldéhyde</text>
                        
                        <line x1="0" y1="-45" x2="0" y2="-25" class="bond"/>
                        
                        <!-- Rest of chain -->
                        <rect x="-12" y="-25" width="24" height="20" rx="4" fill="#334155"/>
                        <text x="0" y="-10" text-anchor="middle" fill="white" font-size="10">C2</text>
                        
                        <line x1="0" y1="-5" x2="0" y2="15" class="bond" stroke-dasharray="4"/>
                        <text x="0" y="30" text-anchor="middle" fill="#94a3b8" font-size="10">...</text>
                        <line x1="0" y1="40" x2="0" y2="60" class="bond" stroke-dasharray="4"/>
                        
                        <rect x="-15" y="60" width="30" height="20" rx="4" fill="#334155"/>
                        <text x="0" y="75" text-anchor="middle" fill="white" font-size="10">C5-OH</text>
                    </g>
                    
                    <!-- Arrow -->
                    <g transform="translate(250, 160)">
                        <path d="M -30 0 C -10 -30 10 -30 30 0" fill="none" stroke="#22c55e" stroke-width="2"/>
                        <polygon points="30,0 22,-5 22,5" fill="#22c55e"/>
                        <text x="0" y="-40" text-anchor="middle" fill="#22c55e" font-size="11">cyclisation</text>
                        <text x="0" y="30" text-anchor="middle" fill="#94a3b8" font-size="10">C5-OH attaque</text>
                        <text x="0" y="45" text-anchor="middle" fill="#94a3b8" font-size="10">le CHO</text>
                    </g>
                    
                    <!-- Cyclic form -->
                    <g transform="translate(370, 160)">
                        <text x="0" y="-100" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="bold">Forme cyclique</text>
                        
                        <!-- Simplified ring -->
                        <polygon points="0,-50 35,-25 35,25 0,50 -35,25 -35,-25" 
                                 fill="rgba(34,197,94,0.1)" stroke="#64748b" stroke-width="2"/>
                        
                        <!-- O in ring -->
                        <circle cx="35" cy="0" r="10" fill="#ef4444"/>
                        <text x="35" y="4" text-anchor="middle" fill="white" font-size="9">O</text>
                        
                        <!-- C1 - THE ANOMERIC CARBON -->
                        <circle cx="0" cy="-50" r="18" class="chiral-center"/>
                        <text x="0" y="-45" text-anchor="middle" fill="white" font-size="11" font-weight="bold">C1*</text>
                        
                        <!-- Highlight -->
                        <circle cx="0" cy="-50" r="25" stroke="#f59e0b" stroke-width="3" fill="none" stroke-dasharray="5"/>
                        
                        <!-- Arrow pointing to C1 -->
                        <line x1="50" y1="-70" x2="25" y2="-55" stroke="#f59e0b" stroke-width="2"/>
                        <text x="75" y="-75" fill="#f59e0b" font-size="11" font-weight="bold">NOUVEAU C*!</text>
                        <text x="75" y="-60" fill="#f59e0b" font-size="10">= anomérique</text>
                        
                        <!-- OH on C1 (can be up or down) -->
                        <line x1="0" y1="-32" x2="0" y2="-15" class="bond"/>
                        <text x="0" y="-5" text-anchor="middle" fill="#ef4444" font-size="10">OH</text>
                        <text x="-30" y="0" fill="#94a3b8" font-size="9">α ou β</text>
                    </g>
                    
                    <!-- Explanation box -->
                    <rect x="80" y="230" width="340" height="35" rx="8" fill="rgba(245,158,11,0.15)"/>
                    <text x="250" y="252" text-anchor="middle" fill="#f59e0b" font-size="12">
                        Le CHO devient un C* lors de la cyclisation → C anomérique
                    </text>
                </svg>
            `
        },
        back: {
            definition: "Le carbone anomérique est le C1 (ex-aldéhyde) qui devient chiral lors de la cyclisation",
            details: [
                "Dans la forme ouverte: C1 = aldéhyde (CHO), pas chiral",
                "Lors de la cyclisation: le C5-OH attaque le CHO",
                "C1 devient un NOUVEAU centre chiral",
                "Deux configurations possibles: α ou β"
            ],
            example: {
                title: "Formation",
                text: "Quand le glucose cyclise, l'attaque peut se faire par deux faces → α-glucose OU β-glucose."
            },
            mnemonic: {
                title: "🧠 Origine",
                text: "ANOMérique = ANOMAL = ce carbone apparaît \"anormalement\" lors de la cyclisation!"
            }
        }
    },
    {
        id: "anom-03",
        category: "anomerie",
        type: "application",
        front: {
            title: "α vs β - Importance Biologique",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <text x="250" y="25" text-anchor="middle" class="mol-label">Conséquences biologiques majeures!</text>
                    
                    <!-- Starch/Glycogen (alpha) -->
                    <g transform="translate(130, 130)">
                        <text x="0" y="-70" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="bold">Liaisons α</text>
                        
                        <!-- Chain of hexagons -->
                        <polygon points="-60,-20 -40,-35 -20,-20 -20,10 -40,25 -60,10" 
                                 fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
                        <polygon points="0,-20 20,-35 40,-20 40,10 20,25 0,10" 
                                 fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
                        <polygon points="60,-20 80,-35 100,-20 100,10 80,25 60,10" 
                                 fill="rgba(34,197,94,0.2)" stroke="#22c55e" stroke-width="2"/>
                        
                        <!-- Alpha links (curved down) -->
                        <path d="M -20 -5 Q -10 15 0 -5" fill="none" stroke="#22c55e" stroke-width="2"/>
                        <path d="M 40 -5 Q 50 15 60 -5" fill="none" stroke="#22c55e" stroke-width="2"/>
                        
                        <text x="20" y="60" text-anchor="middle" fill="#22c55e" font-size="12">AMIDON</text>
                        <text x="20" y="80" text-anchor="middle" fill="#22c55e" font-size="12">GLYCOGÈNE</text>
                        <text x="20" y="105" text-anchor="middle" fill="#94a3b8" font-size="10">→ Digestible! 🍞</text>
                    </g>
                    
                    <!-- VS -->
                    <text x="250" y="130" text-anchor="middle" fill="#64748b" font-size="20">VS</text>
                    
                    <!-- Cellulose (beta) -->
                    <g transform="translate(370, 130)">
                        <text x="0" y="-70" text-anchor="middle" fill="#ef4444" font-size="13" font-weight="bold">Liaisons β</text>
                        
                        <!-- Chain of hexagons (alternating orientation) -->
                        <polygon points="-60,-20 -40,-35 -20,-20 -20,10 -40,25 -60,10" 
                                 fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2"/>
                        <polygon points="0,10 20,25 40,10 40,-20 20,-35 0,-20" 
                                 fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2"/>
                        <polygon points="60,-20 80,-35 100,-20 100,10 80,25 60,10" 
                                 fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="2"/>
                        
                        <!-- Beta links (straight) -->
                        <line x1="-20" y1="-5" x2="0" y2="-5" stroke="#ef4444" stroke-width="2"/>
                        <line x1="40" y1="-5" x2="60" y2="-5" stroke="#ef4444" stroke-width="2"/>
                        
                        <text x="20" y="60" text-anchor="middle" fill="#ef4444" font-size="12">CELLULOSE</text>
                        <text x="20" y="80" text-anchor="middle" fill="#ef4444" font-size="12">(fibres végétales)</text>
                        <text x="20" y="105" text-anchor="middle" fill="#94a3b8" font-size="10">→ Non digestible! 🌿</text>
                    </g>
                    
                    <!-- Key message -->
                    <rect x="80" y="220" width="340" height="45" rx="10" fill="rgba(99,102,241,0.15)"/>
                    <text x="250" y="240" text-anchor="middle" fill="#6366f1" font-size="12" font-weight="bold">
                        Même glucose, mais α vs β change TOUT!
                    </text>
                    <text x="250" y="257" text-anchor="middle" fill="#94a3b8" font-size="11">
                        Nous digérons l'amidon (α) mais pas la cellulose (β)
                    </text>
                </svg>
            `
        },
        back: {
            definition: "La configuration α ou β détermine les propriétés biologiques des polysaccharides",
            details: [
                "Liaisons α (amidon, glycogène): chaînes enroulées, digestibles",
                "Liaisons β (cellulose): chaînes droites, rigides, NON digestibles",
                "Nos enzymes (amylases) coupent SEULEMENT les liaisons α",
                "Les herbivores ont des bactéries qui digèrent le β"
            ],
            example: {
                title: "Applications",
                text: "Le pain (amidon α) nous nourrit. L'herbe (cellulose β) ne peut pas - même glucose pourtant!"
            },
            mnemonic: {
                title: "🧠 Retenir",
                text: "α = Aliment (digestible). β = Bois (non digestible). La lettre dit tout!"
            }
        }
    },

    // ========================================
    // QUIZ & RECAP CARDS
    // ========================================
    {
        id: "quiz-01",
        category: "all",
        type: "quiz",
        front: {
            title: "🎯 Quiz: Identifiez l'Isomérie",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <text x="250" y="40" text-anchor="middle" class="mol-label">Deux molécules avec:</text>
                    
                    <g transform="translate(250, 130)">
                        <rect x="-180" y="-50" width="360" height="100" rx="15" fill="rgba(99,102,241,0.1)" stroke="#6366f1" stroke-width="2"/>
                        
                        <text x="0" y="-20" text-anchor="middle" fill="#f8fafc" font-size="16">
                            • Même formule brute ✓
                        </text>
                        <text x="0" y="10" text-anchor="middle" fill="#f8fafc" font-size="16">
                            • Même groupe fonctionnel ✓
                        </text>
                        <text x="0" y="40" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="bold">
                            • 1 seul C* de configuration différente
                        </text>
                    </g>
                    
                    <text x="250" y="220" text-anchor="middle" fill="#94a3b8" font-size="14">
                        Quel type d'isomérie?
                    </text>
                </svg>
            `
        },
        back: {
            definition: "ÉPIMÉRIE ! ⭐",
            details: [
                "1 seul C* différent = Épimérie",
                "Si c'était 2+ C* → Diastéréoisomérie",
                "Si images miroir → Énantiomérie",
                "Si grp fonctionnel différent → Tautomérie"
            ],
            example: {
                title: "Rappel ETEDA",
                text: "E-nantiomerie, T-automérie, E-pimérie (1 C*), D-iastéréoisomérie (2+ C*), A-nomérie"
            },
            mnemonic: {
                title: "🧠 Méthode de réponse",
                text: "1) Même formule? 2) Même grp fonctionnel? 3) Combien de C* différents? → Réponse!"
            }
        }
    },
    {
        id: "quiz-02",
        category: "all",
        type: "quiz",
        front: {
            title: "🎯 Quiz: L-Alanine et D-Alanine",
            visual: `
                <svg viewBox="0 0 500 250" xmlns="http://www.w3.org/2000/svg">
                    <!-- L-Alanine -->
                    <g transform="translate(130, 125)">
                        <text x="0" y="-80" text-anchor="middle" fill="#8b5cf6" font-size="14" font-weight="bold">L-Alanine</text>
                        
                        <circle cx="0" cy="0" r="20" class="chiral-center"/>
                        <text x="0" y="5" text-anchor="middle" fill="white" font-size="12">C*</text>
                        
                        <line x1="0" y1="-20" x2="0" y2="-50" class="bond"/>
                        <text x="0" y="-60" text-anchor="middle" fill="#9ca3af" font-size="12">H</text>
                        
                        <line x1="20" y1="0" x2="50" y2="0" class="bond"/>
                        <text x="65" y="5" text-anchor="middle" fill="#3b82f6" font-size="12">NH₂</text>
                        
                        <line x1="0" y1="20" x2="0" y2="50" class="bond"/>
                        <text x="0" y="65" text-anchor="middle" fill="#94a3b8" font-size="12">CH₃</text>
                        
                        <line x1="-20" y1="0" x2="-50" y2="0" class="bond"/>
                        <text x="-70" y="5" text-anchor="middle" fill="#ef4444" font-size="12">COOH</text>
                    </g>
                    
                    <!-- Mirror -->
                    <line x1="250" y1="30" x2="250" y2="200" class="mirror-line"/>
                    <text x="250" y="220" text-anchor="middle" fill="#94a3b8" font-size="12">Miroir</text>
                    
                    <!-- D-Alanine (mirror) -->
                    <g transform="translate(370, 125)">
                        <text x="0" y="-80" text-anchor="middle" fill="#ec4899" font-size="14" font-weight="bold">D-Alanine</text>
                        
                        <circle cx="0" cy="0" r="20" class="chiral-center"/>
                        <text x="0" y="5" text-anchor="middle" fill="white" font-size="12">C*</text>
                        
                        <line x1="0" y1="-20" x2="0" y2="-50" class="bond"/>
                        <text x="0" y="-60" text-anchor="middle" fill="#9ca3af" font-size="12">H</text>
                        
                        <line x1="-20" y1="0" x2="-50" y2="0" class="bond"/>
                        <text x="-65" y="5" text-anchor="middle" fill="#3b82f6" font-size="12">NH₂</text>
                        
                        <line x1="0" y1="20" x2="0" y2="50" class="bond"/>
                        <text x="0" y="65" text-anchor="middle" fill="#94a3b8" font-size="12">CH₃</text>
                        
                        <line x1="20" y1="0" x2="50" y2="0" class="bond"/>
                        <text x="70" y="5" text-anchor="middle" fill="#ef4444" font-size="12">COOH</text>
                    </g>
                    
                    <text x="250" y="30" text-anchor="middle" fill="#6366f1" font-size="14">
                        Quelle relation entre ces deux molécules?
                    </text>
                </svg>
            `
        },
        back: {
            definition: "ÉNANTIOMÉRIE ! 🪞",
            details: [
                "Images miroir l'une de l'autre ✓",
                "Non superposables ✓",
                "Un seul C* (le carbone α)",
                "Même groupe fonctionnel (acide aminé)"
            ],
            example: {
                title: "Attention!",
                text: "Ce n'est PAS de l'épimérie car les deux molécules sont images miroir COMPLÈTES, pas juste une inversion sur un C*."
            },
            mnemonic: {
                title: "🧠 Distinction clé",
                text: "Miroir + non superposable = Énantiomérie. Simple inversion d'un C* (sans miroir complet) = Épimérie."
            }
        }
    },
    {
        id: "recap-01",
        category: "all",
        type: "recap",
        front: {
            title: "📋 RÉCAP: ETEDA - Les 5 Types",
            visual: `
                <svg viewBox="0 0 500 280" xmlns="http://www.w3.org/2000/svg">
                    <!-- E -->
                    <g transform="translate(60, 60)">
                        <circle cx="0" cy="0" r="25" fill="#8b5cf6"/>
                        <text x="0" y="8" text-anchor="middle" fill="white" font-size="18" font-weight="bold">E</text>
                        <text x="0" y="45" text-anchor="middle" fill="#8b5cf6" font-size="10">Énantio</text>
                        <text x="0" y="58" text-anchor="middle" fill="#94a3b8" font-size="9">L/D miroir</text>
                    </g>
                    
                    <!-- T -->
                    <g transform="translate(160, 60)">
                        <circle cx="0" cy="0" r="25" fill="#06b6d4"/>
                        <text x="0" y="8" text-anchor="middle" fill="white" font-size="18" font-weight="bold">T</text>
                        <text x="0" y="45" text-anchor="middle" fill="#06b6d4" font-size="10">Tauto</text>
                        <text x="0" y="58" text-anchor="middle" fill="#94a3b8" font-size="9">grp fonct≠</text>
                    </g>
                    
                    <!-- E -->
                    <g transform="translate(260, 60)">
                        <circle cx="0" cy="0" r="25" fill="#f59e0b"/>
                        <text x="0" y="8" text-anchor="middle" fill="white" font-size="18" font-weight="bold">E</text>
                        <text x="0" y="45" text-anchor="middle" fill="#f59e0b" font-size="10">Épi</text>
                        <text x="0" y="58" text-anchor="middle" fill="#94a3b8" font-size="9">1 C*</text>
                    </g>
                    
                    <!-- D -->
                    <g transform="translate(360, 60)">
                        <circle cx="0" cy="0" r="25" fill="#ef4444"/>
                        <text x="0" y="8" text-anchor="middle" fill="white" font-size="18" font-weight="bold">D</text>
                        <text x="0" y="45" text-anchor="middle" fill="#ef4444" font-size="10">Diastéréo</text>
                        <text x="0" y="58" text-anchor="middle" fill="#94a3b8" font-size="9">2+ C*</text>
                    </g>
                    
                    <!-- A -->
                    <g transform="translate(440, 60)">
                        <circle cx="0" cy="0" r="25" fill="#22c55e"/>
                        <text x="0" y="8" text-anchor="middle" fill="white" font-size="18" font-weight="bold">A</text>
                        <text x="0" y="45" text-anchor="middle" fill="#22c55e" font-size="10">Anomérie</text>
                        <text x="0" y="58" text-anchor="middle" fill="#94a3b8" font-size="9">α/β</text>
                    </g>
                    
                    <!-- Summary table -->
                    <rect x="30" y="130" width="440" height="130" rx="10" fill="rgba(30,41,59,0.8)" stroke="#334155"/>
                    
                    <text x="50" y="155" fill="#8b5cf6" font-size="11">🪞 Énantiomérie: images miroir, non superposables</text>
                    <text x="50" y="175" fill="#06b6d4" font-size="11">🔄 Tautomérie: même formule, grp fonctionnel DIFFÉRENT</text>
                    <text x="50" y="195" fill="#f59e0b" font-size="11">⭐ Épimérie: 1 SEUL C* de config différente</text>
                    <text x="50" y="215" fill="#ef4444" font-size="11">🎯 Diastéréoisomérie: AU MOINS 2 C* différents</text>
                    <text x="50" y="235" fill="#22c55e" font-size="11">🍬 Anomérie: config du carbone anomérique (α/β)</text>
                </svg>
            `
        },
        back: {
            definition: "ETEDA = Méthode pour retenir les 5 types d'isomérie",
            details: [
                "<span style='color:#8b5cf6'>E</span>nantiomérie: L/D, miroir, non superposable",
                "<span style='color:#06b6d4'>T</span>automérie: groupe fonctionnel différent",
                "<span style='color:#f59e0b'>E</span>pimérie: 1 C* différent",
                "<span style='color:#ef4444'>D</span>iastéréoisomérie: 2+ C* différents",
                "<span style='color:#22c55e'>A</span>nomérie: carbone anomérique α/β"
            ],
            example: {
                title: "Pour l'examen",
                text: "Question typique: 'Quelle relation entre X et Y?' → Vérifiez: miroir? grp fonct? combien de C* différents?"
            },
            mnemonic: {
                title: "🧠 ETEDA en action",
                text: "Écris ETEDA sur ta feuille de brouillon au début de l'exam. C'est ton guide!"
            }
        }
    },
    {
        id: "recap-02",
        category: "all",
        type: "flowchart",
        front: {
            title: "🔀 Arbre de Décision: Identifier l'Isomérie",
            visual: `
                <svg viewBox="0 0 500 300" xmlns="http://www.w3.org/2000/svg">
                    <!-- Start -->
                    <rect x="175" y="10" width="150" height="35" rx="17" fill="#6366f1"/>
                    <text x="250" y="33" text-anchor="middle" fill="white" font-size="12" font-weight="bold">Deux molécules isomères</text>
                    
                    <!-- Q1: Same functional group? -->
                    <line x1="250" y1="45" x2="250" y2="65" stroke="#64748b" stroke-width="2"/>
                    <rect x="150" y="65" width="200" height="30" rx="5" fill="#334155" stroke="#64748b"/>
                    <text x="250" y="85" text-anchor="middle" fill="#f8fafc" font-size="11">Même groupe fonctionnel?</text>
                    
                    <!-- No -> Tautomerie -->
                    <line x1="150" y1="80" x2="80" y2="80" stroke="#64748b" stroke-width="2"/>
                    <line x1="80" y1="80" x2="80" y2="110" stroke="#64748b" stroke-width="2"/>
                    <text x="115" y="75" fill="#ef4444" font-size="10">NON</text>
                    <rect x="30" y="110" width="100" height="30" rx="5" fill="#06b6d4"/>
                    <text x="80" y="130" text-anchor="middle" fill="white" font-size="11" font-weight="bold">TAUTOMÉRIE</text>
                    
                    <!-- Yes -> Q2 -->
                    <line x1="250" y1="95" x2="250" y2="125" stroke="#64748b" stroke-width="2"/>
                    <text x="265" y="110" fill="#22c55e" font-size="10">OUI</text>
                    
                    <!-- Q2: Mirror images? -->
                    <rect x="150" y="125" width="200" height="30" rx="5" fill="#334155" stroke="#64748b"/>
                    <text x="250" y="145" text-anchor="middle" fill="#f8fafc" font-size="11">Images miroir non superposables?</text>
                    
                    <!-- Yes -> Enantiomerie -->
                    <line x1="350" y1="140" x2="420" y2="140" stroke="#64748b" stroke-width="2"/>
                    <line x1="420" y1="140" x2="420" y2="170" stroke="#64748b" stroke-width="2"/>
                    <text x="385" y="135" fill="#22c55e" font-size="10">OUI</text>
                    <rect x="370" y="170" width="100" height="30" rx="5" fill="#8b5cf6"/>
                    <text x="420" y="190" text-anchor="middle" fill="white" font-size="11" font-weight="bold">ÉNANTIOMÉRIE</text>
                    
                    <!-- No -> Q3 -->
                    <line x1="250" y1="155" x2="250" y2="185" stroke="#64748b" stroke-width="2"/>
                    <text x="265" y="170" fill="#ef4444" font-size="10">NON</text>
                    
                    <!-- Q3: Anomeric carbon? -->
                    <rect x="150" y="185" width="200" height="30" rx="5" fill="#334155" stroke="#64748b"/>
                    <text x="250" y="205" text-anchor="middle" fill="#f8fafc" font-size="11">Différence sur C anomérique?</text>
                    
                    <!-- Yes -> Anomerie -->
                    <line x1="350" y1="200" x2="420" y2="200" stroke="#64748b" stroke-width="2"/>
                    <line x1="420" y1="200" x2="420" y2="230" stroke="#64748b" stroke-width="2"/>
                    <text x="385" y="195" fill="#22c55e" font-size="10">OUI</text>
                    <rect x="370" y="230" width="100" height="30" rx="5" fill="#22c55e"/>
                    <text x="420" y="250" text-anchor="middle" fill="white" font-size="11" font-weight="bold">ANOMÉRIE</text>
                    
                    <!-- No -> Q4 -->
                    <line x1="250" y1="215" x2="250" y2="245" stroke="#64748b" stroke-width="2"/>
                    <text x="265" y="230" fill="#ef4444" font-size="10">NON</text>
                    
                    <!-- Q4: How many C* differ? -->
                    <rect x="150" y="245" width="200" height="30" rx="5" fill="#334155" stroke="#64748b"/>
                    <text x="250" y="265" text-anchor="middle" fill="#f8fafc" font-size="11">Combien de C* différents?</text>
                    
                    <!-- 1 C* -> Epimerie -->
                    <line x1="150" y1="260" x2="80" y2="260" stroke="#64748b" stroke-width="2"/>
                    <line x1="80" y1="260" x2="80" y2="280" stroke="#64748b" stroke-width="2"/>
                    <text x="115" y="255" fill="#f59e0b" font-size="10">1 C*</text>
                    <rect x="30" y="280" width="100" height="25" rx="5" fill="#f59e0b"/>
                    <text x="80" y="297" text-anchor="middle" fill="white" font-size="10" font-weight="bold">ÉPIMÉRIE</text>
                    
                    <!-- 2+ C* -> Diastereoisomerie -->
                    <line x1="350" y1="260" x2="420" y2="260" stroke="#64748b" stroke-width="2"/>
                    <line x1="420" y1="260" x2="420" y2="280" stroke="#64748b" stroke-width="2"/>
                    <text x="380" y="255" fill="#ef4444" font-size="10">2+ C*</text>
                    <rect x="355" y="280" width="130" height="25" rx="5" fill="#ef4444"/>
                    <text x="420" y="297" text-anchor="middle" fill="white" font-size="9" font-weight="bold">DIASTÉRÉOISOMÉRIE</text>
                </svg>
            `
        },
        back: {
            definition: "Suivez cet arbre de décision pour identifier rapidement le type d'isomérie",
            details: [
                "1️⃣ Groupe fonctionnel différent? → TAUTOMÉRIE",
                "2️⃣ Images miroir non superposables? → ÉNANTIOMÉRIE",
                "3️⃣ Différence sur C anomérique? → ANOMÉRIE",
                "4️⃣ 1 seul C* différent? → ÉPIMÉRIE",
                "5️⃣ 2+ C* différents? → DIASTÉRÉOISOMÉRIE"
            ],
            example: {
                title: "Utilisation",
                text: "Imprimez ou dessinez cet arbre! Posez les questions dans l'ordre pour trouver la réponse à coup sûr."
            },
            mnemonic: {
                title: "🧠 Ordre des questions",
                text: "Grp fonct → Miroir → Anomérique → Nombre de C*. Dans cet ordre!"
            }
        }
    }
];

// Export for use in app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = flashcardData;
}
