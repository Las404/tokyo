/* English. js/data.js 와 같은 자리를 덮어쓴다 (null = 원문 그대로) */
TH_SET({
  ui: {
    title: 'Tokyo Hunter Simulator', q: ['“', '”'], dot: '. ', sep: ', ',
    nav: { world: 'World', factions: 'Factions', characters: 'Characters', forms: 'Full Forms', city: 'City', relations: 'Relations', entry: 'Your Record', secret: 'Classified' },
    skip: 'Skip', enter: 'Enter Tokyo', replay: 'Replay intro', menu: 'Menu', close: 'Close', prev: 'Previous', next: 'Next', more: 'See more', lang: 'Language',
    gate: 'Rifts found', gateFound: 'You found a rift. {n} / {t}', gateAll: 'You found every hidden rift. You can now see everyone’s true form on the Characters page.',
    trueForm: 'Show true forms', humanForm: 'Show human faces',
    age: 'Age', height: 'Height', rank: 'Rank', type: 'Type', look: 'Looks', persona: 'Personality', speech: 'Speech', tic: 'Says often', mut: 'Mutation', arm: 'Weapon', form: 'Full form record', formAt: 'Record {n} / {t}', human1: 'Human face', form1: 'Back to full form', person: 'Character file', rel: 'Relations', secret: 'Secret',
    full: 'Full mutation', back: 'Back to human face', drag: 'Drag across the picture to open the rift',
    all: 'All', star: 'Key relations', search: 'Search names or text', none: 'Nothing found.', count: '{n}',
    human: 'Human', karma: 'Karma', sealed: 'Sealed file', sealedNote: 'Open the Classified page to read this.', toSecret: 'Go to Classified'
  },
  intro: [
    'Japan, today.',
    'Through small rifts that hardly anyone notices,',
    'beings from another world cross over. They are called Karma.',
    'Some Karma rampage like monsters.',
    'Some hide among us, wearing human faces.',
    'Hunters take up liminite weapons and hunt them down,',
    'and a few Karma stand with humans and fight at their side.'
  ],
  world: {
    h1: 'They live among us<br>with <em>human faces</em>',
    lead: 'Gates are small rifts that hardly anyone notices. This is the story of the Karma who came through them, the hunters who track them down, and the Karma who chose the human side.',
    go: 'Meet the characters', go2: 'Find your place',
    line: { h: 'What lies behind the face', p: 'Sentient Karma live with human faces, but a full mutation wipes that face away. The more power they use, the greater the risk of being exposed.', hint: 'Move across the screen to open the rift' },
    rule: {
      h: 'Hunger ends in a rampage', p: 'Everyone in this world knows the rule. Sentient Karma are no exception.', label: 'Hunger', feed: 'Give a blood pack',
      st: [
        ['Stable', 'Just after a blood pack. They can live with a human face. The Association supplies blood packs to Whites on fixed dates.'],
        ['Hungry', 'The Association checks hunger levels before every mission. A White who hasn’t eaten in too long is pulled from duty.'],
        ['At the limit', '“...Mio. Today’s blood pack... it hasn’t come yet.”'],
        ['Rampage', 'Reason snaps, and they devour any living thing in sight. Their mind returns once they are full, but what they did during the rampage cannot be undone.']
      ],
      facts: [
        ['Teammate and watcher', 'If an assigned Karma goes on a rampage, their own teammates must bring them down.'],
        ['Those who wait for it', 'Babel and the Byakuya Society isolate Whites and starve them. That way, an Association team collapses from within.'],
        ['The hand that holds the leash', 'Amano Pharma has a monopoly on blood packs. Every White the Association has is on Amano’s leash.']
      ]
    },
    karma: {
      h: 'Karma', p: 'Beings who came from beyond the gates. No one can tell their real age. Sentient Karma have a self and a language, so you can talk and bargain with them. Mindless Karma have nothing left but instinct.',
      types: [
        ['Armament', 'Blades, scythes and spears grow from the body.'], ['Elemental', 'Commands fire, cold and lightning.'],
        ['Hex', 'Curses, illusions, allure. Power without a shape.'], ['Biomorph', 'Reshapes the body with tentacles, shells and wings.'],
        ['Blood', 'Controls blood.'], ['Swarm', 'Insects, butterflies, copies. One body becomes many.'],
        ['Anomaly', 'Rare powers that fit no category, such as space or sensing.']
      ],
      gradeH: 'Threat levels', grades: [
        [null, 'Green', 'Even a rookie hunter can handle it.'], [null, 'Blue', 'A few experienced hunters can handle it. Most mindless Karma fall here.'],
        [null, 'Red', 'Threatens a whole district. An elite team is sent in and the area is sealed off.'], [null, 'Purple', 'Can shake an entire city. Only top hunters stand a chance.'],
        [null, 'Black', 'Its very existence is a disaster. Only a few exist in the world.']
      ],
      foodH: 'What they eat', food: [
        ['Mindless Karma', 'Anything alive: people, livestock, wild animals.'],
        ['Sentient Karma in hiding', 'They could live on raw meat or cow’s liver. But most of them eat people. Carefully, and only as many as can pass for missing persons.'],
        ['Whites', 'Registered on the condition that they eat only substitutes. If they are found to have eaten a person, they lose their status.']
      ]
    },
    white: {
      h: 'White', p: 'Sentient Karma judged to be of benefit to humanity. They are registered, monitored, and assigned one to each hunter team. Those in hiding call this registration “the leash”.',
      name: 'Renge', ok: 'White (Red)', no: 'Red', teamL: 'Assigned to', team: 'Inspector’s team', noTeam: 'None. Hunting target', okS: 'ACTIVE', noS: 'REVOKED',
      hold: 'Hold to revoke status', undo: 'Register again',
      q: 'You have violated regulations. As of this moment, your White status is revoked.', by: 'Ichinose Ren, Inspector', after: 'Yesterday’s teammate becomes today’s target.'
    },
    hunter: {
      h: 'Hunters', p: 'Most of them fight with equipment. Ranks run from F to EX, and Japan has only three EX hunters.',
      arms: [
        ['Liminite weapons', 'Made from a rare mineral found around gates. Their power is a pure cut and a pure thrust. The stronger the Karma that came through a gate, the better the liminite it leaves. Only a few pieces of black liminite exist in the world.'],
        ['Karma weapons', 'Made by Amano Pharma from captured Karma. The wielder uses the powers of the Karma it was made from. They are few and expensive, so only hunters of rank S and above, or a handful of elite teams, ever receive one.']
      ]
    },
    gate: { h: 'What no one knows', p: 'No one knows what lies beyond the gates, or why Karma cross over. A giant gate opening is a rare disaster.', b: 'Babel wants to force a giant gate open, and the Association wants to stop it. Caught in between, Karma in hiding try not to be hunted, and Whites hold on between the leash and starvation.' }
  },
  factions: {
    assoc: { n: 'Hunter Association', side: 'Human', base: 'Shinjuku, Tokyo', sub: 'with branches in Osaka, Yokohama, Sapporo and Fukuoka', one: 'The state-approved organization that hunts Karma', d: 'It ranks hunters, watches the gates, registers Whites and supplies their blood packs. Any Karma who is not a White is a target.' },
    amano: { n: 'Amano Pharma', side: 'Human', base: 'Shinagawa, Tokyo', sub: 'with a laboratory in Hokkaido', one: 'The patron who stands above everyone', d: 'A giant corporation with a monopoly on the artificial blood packs Whites live on. It also makes Karma weapons, and it is the Association’s biggest sponsor.' },
    hozuki: { n: 'Hozuki', side: 'Karma', base: 'Yanaka, Tokyo', sub: 'in an old funeral home', one: 'The coexistence faction that wants to live without killing', d: 'They take in bodies no one claims and eat only the dead. They hide Karma who have nowhere to go and teach them how to pass as human.' },
    byakuya: { n: 'Byakuya Society', side: 'Karma', base: 'Under Ginza, Tokyo', sub: 'in a secret club', one: 'A social circle that enjoys people as cuisine', d: 'Wealthy sentient Karma gather in masks and trade their prey at auction. Some of the human elite come as guests, too.' },
    babel: { n: 'Babel', k: '', side: 'Karma', base: 'Port of Yokohama', sub: 'in the warehouse district', one: 'Radicals who want a world for Karma', d: 'They want to force a giant gate open. They gather newly arrived mindless Karma and use them as soldiers. They are the only faction openly at war with the Association.' }
  },
  facH: 'Five factions', facP: 'Two on the human side, three on the Karma side. None of them is entirely right.',
  facRelH: 'How they see each other',
  facRel: [
    ['At war', 'Babel wants to open the gate, and the Association wants to stop it.'],
    ['Opposed', 'One recruits Karma with nowhere to go, the other shelters them.'],
    ['Hunter and hidden', 'Hozuki lives out of the Association’s sight.'],
    ['Sponsor', 'Amano stands behind the Association, holding its blood packs and weapons.'],
    ['Tightrope', 'The Society makes no enemies and keeps its balance with money and information.']
  ],
  grade: { green: 'Green', blue: 'Blue', red: 'Red', purple: 'Purple', black: 'Black', wpurple: 'White (Purple)', wred: 'White (Red)' },
  arms: { ayane: ['Karma weapon longsword', 'Blue flame rises along the blade.'] },
  forms: {
    shizuku: ['A downtown crossing in the rain', 'A transparent bell covers the place where the face was, and tentacles pour out from under it. Teal light runs beneath the skin like veins.'],
    renge: ['A burning overpass', 'The whole head turns to flame. Behind two red-hot fists, the road burns too.'],
    yukari: ['A shrine at midnight', 'A horned helm hides the face. Chains of linked blades reach out in every direction.'],
    hana: ['A temple yard in the rain', 'A shell of pink petals wraps the whole body. Every petal that scatters from the fingertips is a blade.'],
    tsuyu: ['A deserted platform', 'The whole body unravels into red blood. Strands of it hang between pillars and walls, taut as thread.'],
    kuze: ['An underground car park', 'Blades fan out from the back, and one arm becomes a greatsword longer than the body.'],
    minase: ['On a bridge at night', 'The back splits open and a swarm of glowing butterflies pours out. No features are left on the face.'],
    shiranui: ['A ballroom strewn with masks', 'She descends upside down on spider silk. Legs curved like scythes close in around the ballroom.'],
    kinjo: ['The ballroom kitchen', 'Kitchen knives grow in a row from the back of the silver armor. Red gums show beneath the helm.'],
    loko: ['A lit shopping street', 'The right arm swells into an iron hammer as big as the body. The ribbon still flutters from the helm.'],
    moko: ['A theater with a torn curtain', 'Both arms become huge scissor blades that close on each other. A torn white ribbon drifts in the air.'],
    kasumi: ['A red-light district in the rain', 'A single rose blooms where the face was. Thorned vines growing along the spine cut across the alley.'],
    sayo: ['A container pier', 'The face vanishes, replaced by armor of layered silver blades. A red rift opens overhead.'],
    shigure: ['The sky over Tokyo', 'The face vanishes, and dark violet scythe blades cover the whole body. Tokyo Tower stands far below.'],
    diego: ['A rooftop in a storm', 'There was never a face to hide. When both arms rise, the outline of the body blurs and lightning falls from the sky.'],
    miyabi: ['An unlit cathedral', 'A halo and wings spread behind white armor. Every feather in those wings is a blade.'],
    kei: ['An underground waterway', 'The skull of a beast opens its jaws. Claws grown longer than the arms cut through the current.'],
    hibari: ['A riverside in the night rain', 'Instead of the eyes that are always closed, eyes open all over the body. Ripples spread between the joined arms.']
  },
  /* 이름, 직함, 계통, 나이, 외형, 성격, 말투, 말버릇, 한마디, 변이, 비밀, 키 */
  chars: {
    ayane: ['Kamishiro Ayane', 'Captain, HQ Team 1', '', 'Age 34', 'Straight, dark navy hair down to the waist, tied back. Gray eyes, no expression. Wears the Association uniform in the form of a long black coat, with a Karma weapon longsword wreathed in blue flame at the hip.', ['Taciturn', 'Overwhelming skill', 'Protects subordinates to the end', 'Poor at showing feelings'], 'Short, calm and formal', '...Step back.', '...Step back. I’ll take it from here.'],
    ren: ['Ichinose Ren', 'Inspector, HQ', '', 'Age 29', 'Neat black hair with a single white streak in the fringe, dark navy eyes, silver-rimmed glasses on a chain. A white inspector’s coat with a raised collar, an armband, white gloves, and a silver-engraved liminite spear for executions.', ['Cold-headed', 'Regulations come first', 'Distrusts Whites', 'Worn out inside'], 'Stiff and formal', 'Those are the regulations.', 'You have violated regulations. As of this moment, your White status is revoked.'],
    mio: ['Aoyagi Mio', 'Leader, Team 7', '', 'Age 26', 'Black hair dyed teal underneath, tied up high. Amber eyes, a plaster on the cheek, a black choker. A black bomber jacket with a number 7 patch over Association combat gear, and twin red liminite daggers glowing in thigh holsters.', ['Bright and warm', 'Treats Whites as real teammates', 'Stubborn', 'Never backs down for the team'], 'Bright and casual', 'It’s okay, it’s okay.', 'Shizuku is one of us. I don’t care what anyone says.'],
    shizuku: ['Shizuku', 'Karma assigned to Team 7', 'Biomorph (tentacles)', 'Looks 23', 'Long hair that shifts from deep navy to glowing blue at the tips, and pale teal eyes with a faint light. A black dress with layered sleeves as clear as jellyfish fins, an Association jacket over it, and a blood pack pouch at the waist.', ['Usually quiet and gentle', 'Loyal to Mio', 'Terrified of starving', 'Once a fight starts, breaks enemies without a change of expression'], 'Slow and polite, trailing off', '...Mio.', '...Mio. Today’s blood pack... it hasn’t come yet.', 'In partial mutation, dozens of huge, translucent tentacles glowing blue spread out behind like a halo.'],
    renge: ['Renge', 'Karma assigned to the Inspector’s team', 'Elemental (fire)', 'Looks 24', 'A red high ponytail and golden eyes. A black cropped jacket and shorts, with an Association monitoring band on the wrist.', ['Rough and defiant', 'Hates Ren', 'And still loyal enough to stay at his side'], 'Rough and casual', 'Hah, again?', 'Off to revoke another one? Aren’t you sick of getting blood on your hands?', 'Fights wrapped in flame.'],
    tsubasa: ['Hayami Tsubasa', 'Rookie hunter', '', 'Age 21', 'Short orange hair with a pin in the fringe, brown eyes. A rookie combat suit that looks a size too big, and a green liminite longsword.', ['Hot-blooded', 'Clumsy', 'Fearless', 'Looks up to the senior hunters'], 'Excited and polite', 'Captain!', 'Captain! I’m coming too! If it’s only a Green, I can handle it by myself!'],
    saki: ['Okumura Saki', 'Liminite weaponsmith', '', 'Age 31', 'Black hair twisted up in a hurry, with goggles on top. Brown eyes, oil-stained overalls tied at the waist, a tank top, a tool belt and a large hammer on the back.', ['Easygoing', 'A craftsman at heart', 'Scolds hunters who mistreat their gear', 'Warmer than expected'], 'Easygoing and casual', 'Good grief.', 'Good grief, you chipped the blade again. You think liminite is free?'],
    touma: ['Saionji Touma', 'Head of the Osaka Branch', '', 'Age 47', 'Slicked-back ash-gray hair and sharp gray eyes with a hint of a smile. A fine three-piece suit and a folding fan.', ['Sly', 'Calculating', 'Impossible to read', 'Suspected of being too close to Amano Pharma'], 'Kansai dialect', 'Aw, c’mon now.', 'Aw, c’mon now, don’t go sayin’ scary things like that. It’s all for the good o’ Japan.', '', 'Takes bribes from Amano and controls the blood pack supply of the Osaka Whites to keep them tame.'],
    soichiro: ['Amano Soichiro', 'Chairman', '', 'Age 58', 'Neat white hair and a gentle smile. Wears a white lab coat over a suit and leans on an ebony cane.', ['Gentle', 'Unshakable conviction', 'Father of the theory of human evolution', 'A fanatic with a smile'], 'Courteous and formal', 'This is evolution.', 'Karma are not a disaster. They are the next step humanity must climb.', '', 'Wants to turn all of humanity into Half-Karma. See the first file on the Classified page.'],
    shiori: ['Amano Shiori', 'Director, Hokkaido Laboratory', '', 'Age 27', 'Long jet-black hair held up with a claw clip, violet eyes with dark circles, a loose white lab coat. Always has a can of coffee in hand.', ['A genius', 'Indifferent', 'Numb to ethics', 'Wants her father’s approval'], 'Flat and casual', 'Hmm.', 'Hmm, this sample’s in good shape. Oh, I mean the living one.'],
    yuri: ['Kurose Yuri', 'Director of External Relations', '', 'Age 30', 'Neat shoulder-length blonde hair and blue-gray eyes. A white blouse, a black suit skirt and pearl earrings.', ['A perfect smile', 'A seasoned negotiator', 'Never shows what is underneath'], 'Polite and formal', 'Of course.', 'If the Association asks, Amano always does its very best.'],
    canaria: ['Canaria', 'Half-Karma Test Subject No. 1', 'Half-Karma', 'Age 21', 'Short, pale blonde hair and light green eyes, one of which is red. A white patient gown and a numbered band on the wrist.', ['Innocent', 'Longs for the world outside', 'Doesn’t know what they are'], 'Childlike and casual', 'Hey, you know...', 'Hey, you know... is there a real sky outside?', 'The first success: keeps a human self while holding the power of a Karma.', 'Locked inside the Hokkaido laboratory. Only the Amano father and daughter know that Canaria exists.'],
    yukari: ['Yukari', 'Owner of the funeral home', 'Armament (chains)', 'Looks in her 40s', 'Black hair neatly held up with a hairpin, violet eyes. A black mourning kimono and prayer beads at the wrist.', ['Gentle', 'Strict about the rules', 'Like a mother to the coexistence faction', 'Regrets having eaten people in the past'], 'Soft and quiet', 'My dear.', 'No one here eats the living, my dear. That is our promise.', 'In partial mutation, black iron chains tipped with blades reach out from the sleeves and back.'],
    hana: ['Hana', 'Funeral home staff', 'Biomorph (shell)', 'Looks 22', 'Pink hair in two braids and green eyes. An apron over a black funeral suit, and always a smile.', ['Cheerful', 'Talkative', 'First to look after new arrivals', 'Hides sadness behind a smile'], 'Bright and casual', 'For real!', 'Welcome! Were you scared? You’re safe here, for real.', 'In partial mutation, pink petal-shaped shells grow from the fingertips and become blades and shields.'],
    tsuyu: ['Tsuyu', 'Newly arrived', 'Blood (blood blades)', 'Looks 20', 'A long blue-gray fringe that covers the eyes, which are gray. A big gray hoodie and bitten nails.', ['Timid', 'Kind', 'Guilt over an accident right after crossing the gate'], 'Polite, with a stammer', 'U-um...', 'I... I didn’t... I didn’t eat anyone... Really...', 'In partial mutation, red blood is drawn from the fingertips in threads as sharp as blades.'],
    kuze: ['Kuze', 'Hearse driver and guard', 'Armament (blades)', 'Looks 35', 'Short black hair and expressionless black eyes. A black suit, white pallbearer’s gloves and a lollipop.', ['Taciturn', 'Loyal to Yukari', 'Acts instead of talking'], 'Short and casual', '...Get in.', '...Get in. No time.', 'In partial mutation, blades rise from the backs of the hands.'],
    akane: ['Akane', 'Allied doctor', '', 'Age 33', 'Wavy auburn hair, half tied up, and brown eyes. A white coat over a turtleneck and a stethoscope around the neck.', ['A cynical philanthropist', 'The source of unclaimed bodies', 'Human, but on the Karma side'], 'Cynical and casual', 'Who knows.', 'The dead don’t hurt anymore. It’s the living who matter.'],
    minase: ['Minase', 'Informant', 'Swarm (blade butterflies)', 'Looks 24', 'A pale violet bob and amber eyes. A gothic blouse with a butterfly brooch, and small butterflies always circling nearby.', ['Mysterious', 'Playful', 'Information always has a price'], 'Dreamy and casual', 'The butterflies say~', 'The butterflies say the Association is on the move tonight.', 'In partial mutation, part of the body scatters into butterflies with bladed wings.'],
    shiranui: ['Shiranui', 'Hostess of the Byakuya Society, “Madam”', 'Biomorph (spider legs)', 'Looks 35', 'Long, wavy black hair with strands of silver, and golden eyes. A black evening dress, long gloves and a silver mask in hand.', ['Elegant', 'Cruel', 'Has her own philosophy of fine dining', 'Hates boredom above all'], 'Elegant and formal', 'Oh my.', 'Tonight’s main dish is... Oh my, was it you?', 'In partial mutation, eight black spider legs with edges like blades extend from her back.', 'A Black-level Karma, but the Association doesn’t know who she really is.'],
    kinjo: ['Kinjo', 'Butler and chef', 'Armament (kitchen knives)', 'Looks 45', 'Slicked-back hair streaked with white, and a monocle. A black tailcoat and white gloves.', ['Faithful', 'A craftsman’s pride', 'Serious about cooking'], 'Courteous and formal', 'Pardon me.', 'The fresher the ingredients, the better. That is only good manners.', 'In partial mutation, the fingertips become blades like kitchen knives.'],
    loko: ['Loko', 'Auctioneer, the elder twin', 'Armament (hammer)', 'Looks 22', 'A black hime cut with a ribbon on the right, and red eyes. A black gothic lolita suit and an auction gavel.', ['Cheerful', 'Born for the stage', 'Always beside her younger twin'], 'Excited, almost singing', 'Now, now!', 'Now, now! On to our next item! The bidding starts at~', 'In partial mutation, the right arm becomes an iron hammer shaped like a giant gavel.'],
    moko: ['Moko', 'Auctioneer, the younger twin', 'Armament (scissors)', 'Looks 22', 'A white hime cut with a ribbon on the left, and blue eyes. A white gothic lolita suit.', ['Expressionless', 'Hardly speaks', 'Finishes her sister’s sentences'], 'One or two words at most', '...Sold.', '...Sold.', 'In partial mutation, the fingers of both hands become long scissor blades.'],
    kasumi: ['Kasumi', 'Procurer of prey', 'Biomorph (thorned vines)', 'Looks 26', 'Long, wavy crimson hair and pink eyes. A fur shawl over a red slip dress, and a perfume bottle in hand.', ['Alluring', 'Enjoys the hunt', 'Clumsy with real feelings'], 'Languid and casual', 'Hehe.', 'Are you lost? It’s all right. Big sister will take you home.', 'In partial mutation, red thorned tentacles like rose vines extend from the back and arms.'],
    haruka: ['Reizei Haruka', 'Regular guest', '', 'Age 25', 'Long, straight black hair with a blunt fringe, and black eyes. A dress fit for a daughter of a noble house, a pearl necklace, and a white mask in hand.', ['Weary of everything', 'Drawn to danger', 'A politician’s daughter and a guest of the Byakuya Society'], 'Formal, like a well-bred lady', 'Oh dear.', 'Is it really so strange to watch humans being eaten?', '', 'The daughter of the Diet member who controls the Association’s budget.'],
    sayo: ['Sayo', 'Leader of Babel', 'Armament (swords)', 'Looks 28', 'Long, straight silver-white hair and red eyes. A long black coat in military style.', ['Charismatic', 'Cool-headed', 'Believes in freeing the Karma', 'Hates humans'], 'Calm and direct', 'The gate will open.', 'The gate will open. We will open it.', 'In full mutation, the face vanishes and becomes armor of layered silver blades.', 'The method for opening the gate was leaked by Amano from behind the scenes. Sayo does not know where it came from.'],
    shigure: ['Shigure', 'Executioner', 'Armament (scythes)', 'Looks 25', 'Short, violet-black hair with long side locks, and purple eyes. A hooded cloak over a black leather bodysuit.', ['Emotionless', 'Worships Sayo', 'Carries out every order'], 'Short and formal', '...It is an order.', '...By order of Lady Sayo. I will start with the neck.', 'In full mutation, the face vanishes and becomes armor covered in dark violet scythe blades.'],
    diego: ['Diego', 'Battle commander', 'Elemental (lightning)', 'Age unknown', 'The silhouette is human, but the whole body is a shadow as black as ink. Where a face should be, there are only two eyes glowing white. The outline bleeds like ink, and lightning snaps from its edges. Neatly dressed in a navy officer’s uniform with gold epaulettes and medals.', ['Hearty', 'Loves battle', 'Loyal to comrades', 'Courteous, like a soldier'], 'Loud and hearty', 'Haha!', 'Haha! The Association again? Good. I’ll face you with full honors.', 'A monstrous sentient Karma. Cannot take on a human disguise.', '', 'About 200cm'],
    miyabi: ['Miyabi', 'Recruiter', 'Armament (feather blades)', 'Looks 27', 'Long, wavy cream-colored hair and green eyes. A white robe like a nun’s habit, and always a smile.', ['Pretends to be merciful', 'A master at winning over lonely Karma'], 'Gentle and polite', 'It’s all right.', 'You were lonely, weren’t you? It’s all right now. Others like you are waiting.', 'In partial mutation, wings spread from the back like an angel’s, and every feather is a sharp blade.'],
    kei: ['Kei', 'Beast tamer', 'Biomorph (claws and fangs)', 'Looks 23', 'A roughly cut green wolf cut and yellow eyes with vertical pupils. A torn tank top, cargo trousers and a whistle around the neck.', ['Wild', 'Loves mindless Karma like pets', 'Merciless to humans'], 'Rough and casual', 'Good boys~', 'Good boys, my babies. See that hunter over there? You can eat.', 'In partial mutation, the nails grow into bladed claws and the teeth into fangs.'],
    hibari: ['Hibari', 'Gate finder', 'Anomaly (sensing)', 'Looks 20', 'Short sky-blue twin tails and silver eyes that are always closed. Headphones around the neck and a big transparent raincoat.', ['Dreamy', 'Eccentric', 'Sharp only when a gate is near'], 'Sleepy and casual', 'Mm...', 'Mm... I smell a gate over there.', 'Senses the presence of gates.', 'Essential for finding the place where a giant gate can be opened.']
  },
  rels: [
    ['The leader who gave her own blood when Shizuku collapsed from hunger. They have been on the same team for two years.'],
    ['The inspector who executed Renge’s former partner. Renge was assigned to his team to be watched. The hatred is real, and so is the loyalty.'],
    ['They once sat at the same table. Since Yukari left, Shiranui has called her a traitor.'],
    ['Rivals who have fought three times without a winner.'],
    ['Miyabi wants to take Tsuyu to Babel. This is where Hozuki and Babel collide.'],
    ['Trained Mio in person as a rookie.'],
    ['Are Whites teammates or tools? They clash over everything.'],
    ['Tsubasa believed all Karma were the same. Now that belief is shaking.'],
    ['Saki hates Karma weapons, calling them “weapons with someone else’s breath still in them”.'],
    ['They meet often.', 'What changes hands is bribe money and rigged blood pack supplies.'],
    ['Acts like an old friend, but that is part of the job, too.'],
    ['The daughter wants her father’s approval. The father sees only her talent.'],
    ['', 'A test subject who calls Shiori “big sister”, and the researcher in charge.'],
    ['The first child she ever took in.'],
    ['Found Tsuyu starving and brought the newcomer home.'],
    ['A guard who owes Yukari his life.'],
    ['A human doctor who sends them unclaimed bodies. A former lover lost White status and was hunted down.'],
    ['Sells them information if the price is right. Yukari knows, and lets it be.'],
    ['A butler who has served her for nearly a hundred years.'],
    ['It takes both of them to finish a sentence.'],
    ['Rivals over prey and new recruits.'],
    ['A human guest at a table where humans are eaten.'],
    ['Loyalty close to worship.'],
    ['A “leashed” one on the execution list.'],
    ['A “leashed” one on the execution list.'],
    ['', 'The key to finding where a giant gate can be opened.'],
    ['', 'The source of the method for opening gates. Sayo does not know.']
  ],
  relH: 'Relations', relP: 'Select a face to see only the lines tied to that person. Thick lines are the key relations that drive the story.',
  relSumH: 'All relations', relPick: 'Pick someone.',
  charH: 'Characters', charP: 'Thirty files. Hover over a Karma’s card and what is behind the face starts to show.', charPt: 'Thirty files. Tap a card, then drag across a Karma’s picture to reveal what is behind the face.',
  cityH: 'City',
  places: {
    hq: ['Shinjuku', 'Hunter Association HQ', 'The heart of the state-approved organization that hunts Karma. Here hunters are ranked, Whites are registered, and every movement of the gates is watched.'],
    kabukicho: ['Kabukicho', 'Neon back alleys', 'Rain-soaked neon and streets that never empty at night. There is no better place for a Karma with a human face to blend in.'],
    amano: ['Shinagawa', 'Amano Pharma headquarters', 'The blood packs that keep Whites alive and the Karma weapons hunters carry all come from this company. Even the Association treads carefully here.'],
    lab: ['Hokkaido', 'Amano Laboratory', 'A research facility in a snow-covered forest. Amano Shiori is its director.'],
    hozuki: ['Yanaka', 'Hozuki Funeral Home', 'An old funeral home hung with red lanterns. Karma with nowhere to go hide here and learn to pass as human. No one here eats the living.'],
    yanaka: ['Yanaka Cemetery', 'The cherry tree path', 'A cemetery in the same neighborhood as the funeral home. Hozuki takes in only the dead whom no one will come looking for.'],
    byakuya: ['Under Ginza', 'The Byakuya Society’s secret club', 'A stage where masked guests gather. The auction opens with Loko’s singsong voice and ends with a single word from Moko.'],
    ginza: ['Ginza', 'The glittering surface', 'Luxury shops and lit towers. Few people know what is being traded beneath their feet.'],
    babel: ['Port of Yokohama', 'Babel’s warehouse district', 'Between containers and cranes lit with red warning lights, newly arrived mindless Karma gather and become an army.'],
    tower: ['Tokyo Tower', 'The middle of the city', 'The tower that lights Tokyo’s nights in red. Somewhere in this city, another small rift opens tonight.'],
    osaka: ['Osaka', 'Association Osaka Branch', 'Dotonbori, where neon signs sway on the river. The branch head, Saionji Touma, is always smiling.'],
    yokohama: ['Yokohama', 'Association Yokohama Branch', 'A branch in the same port city as Babel’s base.'],
    sapporo: ['Sapporo', 'Association Sapporo Branch', 'A branch in a snowy northern city. Amano’s laboratory is on the same island, Hokkaido.'],
    fukuoka: ['Fukuoka', 'Association Fukuoka Branch', 'A branch in a southern city where lantern light spreads across the water.']
  },
  entry: {
    h: 'Your Record', p: 'Who are you in this city? Answer a few questions and your place will be recorded.', nameL: 'Name', namePh: 'Leave blank for “No name”', start: 'Start', again: 'Try again', save: 'Save record', noname: 'No name', met: 'First person you meet', a: 'Faction', r: 'Status', g: 'Rank', t: 'Type', w: 'Equipment',
    race: ['Your shadow', ['has the shape of a person', 'sometimes flickers into another shape']],
    q: [
      ['In an alley, a wounded Karma asks you for help.', ['Call the Association and stay nearby', 'Hide them and tell no one', 'Ask what they can give you in return', 'Hold out a hand and say “come with us”', 'Watch how the wound heals']],
      ['Beside you is a teammate who hasn’t eaten in three days.', ['Follow the rules: pull them from duty and report it', 'Share your own portion', 'You know who would put a price on that hunger', 'Tell them to stop holding back', 'Record when they reach their limit']],
      ['You find out an old friend isn’t human.', ['Persuade them to register', 'Nothing changes', 'The more a secret costs, the better', 'At last, you’ve seen their real face', 'You wonder how they got this far']],
      ['The hardest thing to bear is', ['failing to protect someone', 'being left alone', 'being bored', 'bowing your head', 'not knowing']],
      ['A giant gate is about to open.', ['Stop it', 'Get people to safety first', 'Watch from the best seat', 'Open it', 'Look at what lies beyond']]
    ],
    power: ['If your body were to change', ['blades would grow', 'fire would rise', 'your voice would become a curse', 'you would have many arms', 'your blood would move', 'you would scatter into hundreds', 'you would hear what no one else can']],
    res: {
      assoc: ['Rookie hunter', 'Registered White', null, 'Every day you choose between the rules and your teammates. Whichever you pick, you protect something.'],
      hozuki: ['Ally', 'Sheltered Karma', null, 'The door with the red lantern is always open. Keep one promise: never eat the living.'],
      byakuya: ['Masked guest', 'Masked member', null, 'The invitation has no name on it. Once you sit down, you only learn at the end whether you were a guest or the goods.'],
      babel: [null, 'Liberation soldier', null, 'They say the days of bowing are over. No one says what will change once the gate opens.'],
      amano: ['Researcher', null, null, 'Wanting an answer is no crime. But here, no one stops a question from going too far.']
    },
    gear: 'Green liminite'
  },
  secret: {
    h: 'Classified', warn: 'From here on are the core secrets of the story. If you want to discover them yourself in the simulator, it is better to leave this closed.', hold: 'Hold to break the seal', reseal: 'Seal again',
    s1: {
      h: 'Amano Pharma’s theory of human evolution', p: 'The truth does not come out all at once. Start with the rumor and open them one by one.', open: 'Open',
      steps: [
        ['A strange rumor', 'Strange stories are going around about Amano’s products. Supplements and health drinks containing trace amounts of Karma cells are sold all over Japan. Most of the population already carries the seed without knowing it.'],
        ['Who told them?', 'Babel’s method for opening a giant gate came from somewhere. Not even its leader, Sayo, knows from whom.'],
        ['The source', 'The source is Amano. The power that pours out when a giant gate opens will awaken the seeds inside people. Amano needed a hand to open that gate.'],
        ['The new humanity', 'Chairman Amano Soichiro sees Karma not as a disaster but as the next stage. His goal is to turn all of humanity into Half-Karma. A being with the power of a Karma and a human self is what he calls the “new humanity”. The first success is Canaria, locked inside the Hokkaido laboratory.']
      ],
      trigH: 'Paths to the truth', trig: ['Getting close to the Hokkaido laboratory', 'Making contact with Canaria', 'Looking into Kurose Yuri and Saionji Touma', 'Tracing the method’s source through a Babel officer']
    },
    s2: { h: 'The truth about hidden people' },
    s3: {
      h: 'The gate clock', p: 'As time passes, the rift grows wider. Try moving the hand.',
      st: [
        ['Stage 1', 'Beginning', 'Small gates open more often. Babel’s scattered raids and unexplained disappearances continue. There are only rumors.'],
        ['Stage 2', 'Fracture', 'Babel starts searching for the giant gate, and Shigure begins hunting Whites in earnest. The blood pack supply is disrupted.'],
        ['Stage 3', 'All-out war', 'Signs of the giant gate appear, and the Association and Babel go to all-out war. The truth about Amano leaks out piece by piece.'],
        ['Stage 4', 'Opening', 'The attempt to open the giant gate. The moment it opens, people begin to change and Amano is exposed. Stop the gate, strike Amano, or stand with the Karma: the choice is yours.']
      ]
    }
  }
});
