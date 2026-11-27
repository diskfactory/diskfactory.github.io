import type { Project } from "@/types/project";

export const projects: Project[] = [
    {
        id: "dice-mercenaries",
        title: {
            ko: "주사위 용병단",
            en: "Dice Mercenaries",
            "pt-BR": "Dice Mercenaries"
        },
        description: {
            ko: "주사위를 던지고 족보를 완성하라! 용병 넷을 키워 던전을 돌파하는 주사위 로그라이트.",
            en: "Roll the dice and complete your hand! A dice roguelite where you raise four mercenaries and break through the dungeon.",
            "pt-BR": "Roll the dice and complete your hand! A dice roguelite where you raise four mercenaries and break through the dungeon."
        },
        fullDescription: {
            ko: "용병마다 자기 주사위를 하나씩 들고 싸우는 주사위 로그라이트입니다.\n매 턴 주사위 넷을 굴리고, 마음에 안 드는 눈은 다시 굴리고, 족보를 맞춰 파티 전체의 위력을 끌어올리세요.\n\n대장간에서 주사위 면을 강화하고, 전직과 특성으로 용병을 키우고, 보스마다 다른 전투 규칙을 공략하세요. 판마다 다른 던전, 다른 보상, 다른 빌드. 한 판 한 판이 새로운 원정입니다.",
            en: "A dice roguelite where every mercenary fights with a die of their own.\nRoll four dice each turn, reroll the faces you don't like, and complete hands to power up the whole party.\n\nForge stronger die faces, grow your mercenaries through job changes and perks, and figure out each boss's unique battle rules. A different dungeon, different rewards and a different build every run.",
            "pt-BR": "A dice roguelite where every mercenary fights with a die of their own.\nRoll four dice each turn, reroll the faces you don't like, and complete hands to power up the whole party.\n\nForge stronger die faces, grow your mercenaries through job changes and perks, and figure out each boss's unique battle rules. A different dungeon, different rewards and a different build every run."
        },
        thumbnail: "/images/dicemercenaries/Thumbnail.png",
        icon: "/images/dicemercenaries/AppIcon.png",
        tags: [
            "Roguelite",
            "Strategy"
        ],
        privacySlug: "dice-mercenaries",
        termsSlug: "dice-mercenaries",
        screenshots: [
            "/images/dicemercenaries/01.png",
            "/images/dicemercenaries/02.png",
            "/images/dicemercenaries/03.png",
            "/images/dicemercenaries/04.png",
            "/images/dicemercenaries/05.png"
        ],
        features: [
            {
                ko: "용병 넷, 주사위 넷. 남길 눈은 고정하고 나머지만 다시 굴리기",
                en: "Four mercenaries, four dice. Hold the faces you want and reroll the rest",
                "pt-BR": "Four mercenaries, four dice. Hold the faces you want and reroll the rest"
            },
            {
                ko: "원페어부터 포카드까지, 족보로 파티 전체의 위력을 끌어올리는 한 방",
                en: "From one pair to four of a kind, hands that power up the whole party",
                "pt-BR": "From one pair to four of a kind, hands that power up the whole party"
            },
            {
                ko: "대장간 강화, 1차·2차 전직, 특성 카드와 유물로 쌓는 나만의 빌드",
                en: "Build your own way with forging, two tiers of job changes, perk cards and relics",
                "pt-BR": "Build your own way with forging, two tiers of job changes, perk cards and relics"
            },
            {
                ko: "보스마다 다른 전투 규칙, 매번 달라지는 던전 원정",
                en: "Every boss bends the rules, and every run takes a new path through the dungeon",
                "pt-BR": "Every boss bends the rules, and every run takes a new path through the dungeon"
            }
        ]
    },
    {
        id: "swipe-runner",
        title: {
            ko: "스와이프 러너 : 3D 파쿠르 게임",
            en: "Swipe Runner: 3D Parkour Game",
            "pt-BR": "Swipe Runner: jogo de parkour 3D"
        },
        description: {
            ko: "간편한 조작으로 멋진 파쿠르 액션을 경험해보세요!",
            en: "Experience amazing parkour action with simple controls!",
            "pt-BR": "Viva ações incríveis de parkour com controles simples!"
        },
        fullDescription: {
            ko: "3방향 스와이프로 다가오는 여러 장애물을 피해 멋진 파쿠르 액션을 수행해보세요!\n아슬아슬하게 피할수록 더 빨리지고 파쿠르중 부딪힌 장애물은 부숴버릴 수 있습니다!",
            en: "Perform amazing parkour actions by swiping through multiple obstacles coming your way!\nThe faster you avoid, the faster you move, and obstacles you hit during parkour can be destroyed.",
            "pt-BR": "Faça manobras de parkour desviando dos obstáculos que vêm pela frente com gestos de deslizar em 3 direções.\nQuanto mais no limite você desviar, mais rápido fica, e os obstáculos atingidos durante o parkour podem ser destruídos."
        },
        thumbnail: "/images/swiperunner/screen1_ko.png",
        icon: "/images/swiperunner/appicon.png",
        tags: [
            "Casual",
            "Action",
            "Parkour"
        ],
        links: {
            playstore: "https://play.google.com/store/apps/details?id=com.diskfactory.swiperunner"
        },
        privacySlug: "swipe-runner",
        accountDeletionSlug: "swipe-runner",
        youtubeId: "tueZtuWrk2o",
        screenshots: [
            "/images/swiperunner/screenshot1.png",
            "/images/swiperunner/screenshot2.png",
            "/images/swiperunner/screenshot3.png",
            "/images/swiperunner/screenshot4.png",
            "/images/swiperunner/screenshot5.png",
            "/images/swiperunner/screenshot6.png"
        ],
        features: [
            {
                ko: "간편한 스와이프 조작",
                en: "Simple swipe controls",
                "pt-BR": "Controles simples por gesto"
            },
            {
                ko: "다양한 장애물과 파쿠르 액션",
                en: "Various obstacles and parkour actions",
                "pt-BR": "Diversos obstáculos e ações de parkour"
            },
            {
                ko: "아슬아슬할수록 더 빨라지는 스피드",
                en: "The closer the call, the faster you go",
                "pt-BR": "Quanto mais por pouco, maior a velocidade"
            },
            {
                ko: "장애물을 부숴버리는 쾌감",
                en: "Satisfying obstacle destruction",
                "pt-BR": "A satisfação de destruir obstáculos"
            }
        ]
    },
    {
        id: "tank-pop-block-puzzle",
        title: {
            ko: "Tank Pop Block Puzzle",
            en: "Tank Pop Block Puzzle",
            "pt-BR": "Tank Pop Block Puzzle"
        },
        description: {
            ko: "탱크로 블록을 펑펑! 한 손으로 즐기는 캐주얼 블록 퍼즐 게임.",
            en: "Pop blocks with tanks! A casual one-handed block puzzle game.",
            "pt-BR": "Estoure blocos com tanques! Um puzzle casual para jogar com uma mão."
        },
        fullDescription: {
            ko: "탱크를 조준해 같은 색 블록을 연속으로 터뜨리는 캐주얼 블록 퍼즐 게임입니다.\n간단한 조작 속에 숨겨진 전략을 발견하고, 한 번의 발사로 화면을 가득 채운 블록들을 시원하게 정리해보세요!\n\n짧은 시간 동안 가볍게 즐길 수 있어 출퇴근길, 휴식 시간 등 언제 어디서나 부담 없이 플레이할 수 있습니다.",
            en: "A casual block puzzle game where you aim your tank to pop chains of same-colored blocks.\nDiscover the strategy hidden behind simple controls, and clear the screen with satisfying chain reactions in a single shot.\n\nDesigned for short, light play sessions—perfect for commutes, breaks, or anytime you want to relax.",
            "pt-BR": "Um puzzle casual em que você mira o tanque para estourar sequências de blocos da mesma cor.\nDescubra a estratégia por trás dos controles simples e limpe a tela cheia de blocos com reações em cadeia deliciosas em um único disparo.\n\nFeito para partidas curtas e leves, perfeito para o trajeto, uma pausa ou qualquer momento em que você queira relaxar."
        },
        thumbnail: "/images/tankpop/HorizontalThumbnail.png",
        icon: "/images/tankpop/AppIcon_512.png",
        tags: [
            "Casual",
            "Puzzle"
        ],
        links: {
            playstore: "https://play.google.com/store/apps/details?id=com.diskfactory.tankpop"
        },
        privacySlug: "tank-pop-block-puzzle",
        termsSlug: "tank-pop-block-puzzle",
        screenshots: [
            "/images/tankpop/ScreenShot1.png",
            "/images/tankpop/ScreenShot2.png",
            "/images/tankpop/ScreenShot3.png",
            "/images/tankpop/Screenshot4.png",
            "/images/tankpop/Screenshot5.png"
        ],
        features: [
            {
                ko: "한 손으로 즐기는 간편한 조작",
                en: "Easy one-handed controls",
                "pt-BR": "Controles simples para jogar com uma mão"
            },
            {
                ko: "같은 색 블록을 연쇄로 터뜨리는 쾌감",
                en: "Satisfying chain reactions on same-colored blocks",
                "pt-BR": "Reações em cadeia satisfatórias com blocos da mesma cor"
            },
            {
                ko: "짧고 가볍게 즐길 수 있는 캐주얼 퍼즐",
                en: "Short, casual puzzle sessions you can play anywhere",
                "pt-BR": "Partidas curtas e casuais para jogar em qualquer lugar"
            },
            {
                ko: "단순함 속에 숨겨진 전략적 재미",
                en: "Strategic depth hidden behind simple rules",
                "pt-BR": "Diversão estratégica escondida em regras simples"
            }
        ]
    },
    {
        id: "uptiger",
        title: {
            ko: "눈 떠보니 호랑이",
            en: "Up Tiger",
            "pt-BR": "Up Tiger"
        },
        description: {
            ko: "눈을 떠보니 호랑이가 되어버렸다! 튼튼한 밧줄을 잡고 끝없이 올라가는 캐주얼 게임.",
            en: "I woke up as a tiger! Grab sturdy ropes and climb as far as you can in this endless casual game.",
            "pt-BR": "Acordei como um tigre! Pegue as cordas firmes e suba o máximo que puder neste jogo casual infinito."
        },
        fullDescription: {
            ko: "오누이를 키우고 있는 멋진 어머니인 나! 그러던 어느 날 귀가 중 호랑이를 만났고, 너무 놀라 기절했는데 눈을 떠보니 호랑이가 되어버렸다?!\n\n튼튼한 밧줄은 잡고, 썩은 밧줄은 피하세요. 터치 모드와 스와이프 모드 중 원하는 조작 방식을 선택해 끝없이 이어지는 밧줄을 타고 더 높이 올라가 보세요.",
            en: "I was a proud mother raising two children. One day on my way home, I ran into a tiger, fainted from the shock, and when I opened my eyes... I had become the tiger?!\n\nGrab sturdy ropes and avoid rotten ones. Choose between touch mode and swipe mode, then keep climbing higher through an endless chain of ropes.",
            "pt-BR": "Eu era uma mãe orgulhosa criando dois filhos. Um dia, voltando para casa, encontrei um tigre, desmaiei de susto e, quando abri os olhos... eu tinha virado o tigre?!\n\nPegue as cordas firmes e evite as cordas podres. Escolha entre o modo por toque e o modo por gesto, e continue subindo cada vez mais por uma sequência infinita de cordas."
        },
        thumbnail: "/images/uptiger/Thumbnail.png",
        icon: "/images/uptiger/AppIcon2.png",
        tags: [
            "Endless",
            "Casual"
        ],
        links: {
            playstore: "https://play.google.com/store/apps/details?id=com.diskfactory.uptiger"
        },
        privacySlug: "uptiger",
        termsSlug: "uptiger",
        youtubeId: "B249uPjx8CM",
        screenshots: [
            "/images/uptiger/01.png",
            "/images/uptiger/02.png",
            "/images/uptiger/03.png",
            "/images/uptiger/04.png"
        ],
        features: [
            {
                ko: "터치 모드와 스와이프 모드, 두 가지 입력 방식 지원",
                en: "Two input styles: touch mode and swipe mode",
                "pt-BR": "Dois estilos de controle: modo por toque e modo por gesto"
            },
            {
                ko: "튼튼한 밧줄은 잡고, 썩은 밧줄은 피하는 순간 판단",
                en: "Quick decisions: grab sturdy ropes and avoid rotten ones",
                "pt-BR": "Decisões rápidas: pegue as cordas firmes e evite as podres"
            },
            {
                ko: "끝없이 이어지는 가벼운 캐주얼 도전",
                en: "A light casual challenge that keeps going",
                "pt-BR": "Um desafio casual leve que continua sem parar"
            }
        ]
    },
    {
        id: "alrokchagok-macaron",
        title: {
            ko: "알록차곡 마카롱 : 컬러 소트",
            en: "Alrokchagok Macaron: Color Sort",
            "pt-BR": "Alrokchagok Macaron: Color Sort"
        },
        description: {
            ko: "같은 색 마카롱을 모아 포장하고, 손님 주문에 딱 맞게! 귀여운 컬러 소트 퍼즐.",
            en: "Sort macarons by color, pack them up and match every order! A cute color sort puzzle.",
            "pt-BR": "Sort macarons by color, pack them up and match every order! A cute color sort puzzle."
        },
        fullDescription: {
            ko: "마카롱을 같은 색끼리 모아서 포장해주세요.\n손님들이 다양한 마카롱을 원하고 있습니다.\n\n빠르게 마카롱을 정리해 포장하고 손님에게 제공해주세요!",
            en: "Gather macarons of the same color and pack them up.\nYour customers want all kinds of macarons.\n\nSort and pack them quickly and serve your customers!",
            "pt-BR": "Gather macarons of the same color and pack them up.\nYour customers want all kinds of macarons.\n\nSort and pack them quickly and serve your customers!"
        },
        thumbnail: "/images/macaron/Thumbnail.png",
        icon: "/images/macaron/AppIcon.png",
        tags: [
            "Casual",
            "Puzzle"
        ],
        links: {
            playstore: "https://play.google.com/store/apps/details?id=com.diskfactory.colorsort"
        },
        privacySlug: "alrokchagok-macaron",
        termsSlug: "alrokchagok-macaron",
        screenshots: [
            "/images/macaron/01.png",
            "/images/macaron/02.png",
            "/images/macaron/03.png",
            "/images/macaron/04.png",
            "/images/macaron/05.png"
        ],
        features: [
            {
                ko: "같은 색 마카롱을 한 통에 모으는 컬러 소트 퍼즐",
                en: "A color sort puzzle: gather macarons of the same color in one tube",
                "pt-BR": "A color sort puzzle: gather macarons of the same color in one tube"
            },
            {
                ko: "손님 주문에 딱 맞게 마카롱과 음료를 준비하기",
                en: "Prepare macarons and drinks to match each customer's order",
                "pt-BR": "Prepare macarons and drinks to match each customer's order"
            },
            {
                ko: "귀여운 동물 손님들과 크레용으로 그린 듯한 그림체",
                en: "Cute animal customers and a hand-drawn crayon look",
                "pt-BR": "Cute animal customers and a hand-drawn crayon look"
            },
            {
                ko: "짧은 시간에 가볍게 즐기는 캐주얼 퍼즐",
                en: "A light casual puzzle for short breaks",
                "pt-BR": "A light casual puzzle for short breaks"
            }
        ]
    },
    {
        id: "floor-crusher",
        title: {
            ko: "바닥부수기",
            en: "Floor Crusher",
            "pt-BR": "Floor Crusher"
        },
        description: {
            ko: "내 순발력은 얼마나 좋을까? 빠르게 동일한 색의 버튼을 눌러 바닥을 부수세요!",
            en: "How sharp are your reflexes? Tap the button that matches the floor color and smash through it.",
            "pt-BR": "Quão rápidos são seus reflexos? Toque no botão da mesma cor do chão para destruí-lo."
        },
        fullDescription: {
            ko: "4가지 색의 바닥이 무한히 등장합니다. 빠르게 서있는 바닥 색과 동일한 버튼을 눌러 바닥을 부수세요!\n누구보다 빠르게 부숴 고득점을 노려보세요\n\n빠르게 연속으로 바닥을 부수면 더 많은 분노게이지를 얻습니다. 분노로 더 빠르게 바닥을 부수세요!",
            en: "An endless stream of floors in four colors appears. Tap the button that matches the color of the floor you are standing on to break through it.\nAim for a high score by crushing floors faster than anyone else.\n\nSmashing floors in quick succession fills your rage gauge faster. Use that rage to break through even more quickly.",
            "pt-BR": "Uma sequência infinita de pisos em quatro cores aparece sem parar. Toque rapidamente no botão da mesma cor do piso em que você está para quebrá-lo.\nDestrua os pisos mais rápido que todo mundo e tente alcançar a maior pontuação.\n\nQuebrar pisos em sequência enche a barra de fúria mais depressa. Use essa fúria para destruir tudo ainda mais rápido."
        },
        thumbnail: "",
        icon: "/images/pj1/proj1.webp",
        tags: [
            "Casual"
        ],
        links: {
            playstore: "https://play.google.com/store/apps/details?id=com.diskactory.smashdowndown&hl=ko"
        },
        privacySlug: "smash-downdown",
        screenshots: [
            "/images/pj1/img1.jpg"
        ],
        features: [
            {
                ko: "쉽고 직관적인 플레이",
                en: "Easy and intuitive gameplay",
                "pt-BR": "Jogabilidade simples e intuitiva"
            },
            {
                ko: "보고 빠르게 반응하는 순발력 기르기",
                en: "Train your reflexes by seeing and reacting fast",
                "pt-BR": "Treine seus reflexos observando e reagindo rápido"
            }
        ]
    }
];
