// PakSquad Complete Quests Data (205 Quests)
(function() {
    "use strict";

    const QUESTS = {

        "A Kingdom Divided": { points: 3, price: '$2.89', cat: 'Experienced', gp: '15.21M' },
        "A Night at the Theatre": { points: 2, price: '$2.38', cat: 'Master', gp: '12.53M' },
        "A Porcine of Interest": { points: 1, price: '$1.19', cat: 'Novice', gp: '6.26M' },
        "A Soul's Bane": { points: 1, price: '$2.04', cat: 'Intermediate', gp: '10.74M' },
        "A Tail of Two Cats": { points: 2, price: '$2.55', cat: 'Intermediate', gp: '13.42M' },
        "A Taste of Hope": { points: 1, price: '$2.55', cat: 'Experienced', gp: '13.42M' },
        "Alfred Grimhand's Barcrawl": { points: 0, price: '$1.19', cat: 'Miniquest', gp: '6.26M' },
        "Animal Magnetism": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Another Cook's Quest": { points: 1, price: '$0.51', cat: 'Miniquest', gp: '2.68M' },
        "Another Slice of H.A.M.": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "At First Light": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Bear Your Soul": { points: 0, price: '$1.87', cat: 'Miniquest', gp: '9.84M' },
        "Below Ice Mountain": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Beneath Cursed Sands": { points: 2, price: '$8', cat: 'Master', gp: '42.11M' },
        "Between a Rock...": { points: 2, price: '$2.38', cat: 'Experienced', gp: '12.53M' },
        "Big Chompy Bird Hunting": { points: 2, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Biohazard": { points: 3, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Black Knights' Fortress": { points: 3, price: '$0.68', cat: 'Intermediate', gp: '3.58M' },
        "Bone Voyage": { points: 1, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "Cabin Fever": { points: 2, price: '$1.36', cat: 'Experienced', gp: '7.16M' },
        "Children Of The Sun": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Client of Kourend": { points: 1, price: '$1.19', cat: 'Novice', gp: '6.26M' },
        "Clock Tower": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Cold War": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Contact!": { points: 1, price: '$1.19', cat: 'Experienced', gp: '6.26M' },
        "Cook's Assistant": { points: 1, price: '$0.51', cat: 'Novice', gp: '2.68M' },
        "Creature of Fenkenstrain": { points: 2, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Current Affairs": { points: 1, price: '$3.4', cat: 'Novice', gp: '17.89M' },
        "Curse of the Empty Lord": { points: 0, price: '$2.89', cat: 'Miniquest', gp: '15.21M' },
        "Daddy's Home": { points: 0, price: '$1.7', cat: 'Miniquest', gp: '8.95M' },
        "Darkness of Hallowvale": { points: 2, price: '$2.72', cat: 'Experienced', gp: '14.32M' },
        "Death on the Isle": { points: 2, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Death Plateau": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Death to the Dorgeshuun": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Defeating the Culinaromancer": { points: 1, price: '$1.7', cat: 'Miniquest', gp: '8.95M' },
        "Defender Of Varrock": { points: 2, price: '$2.89', cat: 'Experienced', gp: '15.21M' },
        "Demon Slayer": { points: 3, price: '$0.85', cat: 'Novice', gp: '4.47M' },
        "Desert Treasure I": { points: 3, price: '$6.8', cat: 'Master', gp: '35.79M' },
        "Desert Treasure II - The Fallen Empire": { points: 5, price: '$12.58', cat: 'Grandmaster', gp: '66.21M' },
        "Devious Minds": { points: 1, price: '$1.87', cat: 'Experienced', gp: '9.84M' },
        "Doric's Quest": { points: 1, price: '$0.51', cat: 'Novice', gp: '2.68M' },
        "Dragon Slayer I": { points: 2, price: '$1.36', cat: 'Experienced', gp: '7.16M' },
        "Dragon Slayer II": { points: 5, price: '$8.5', cat: 'Grandmaster', gp: '44.74M' },
        "Dream Mentor": { points: 2, price: '$2.21', cat: 'Master', gp: '11.63M' },
        "Druidic Ritual": { points: 4, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Dwarf Cannon": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Eadgar's Ruse": { points: 1, price: '$1.87', cat: 'Intermediate', gp: '9.84M' },
        "Eagles' Peak": { points: 2, price: '$1.36', cat: 'Novice', gp: '7.16M' },
        "Elemental Workshop I": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Elemental Workshop II": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Enakhra's Lament": { points: 2, price: '$1.19', cat: 'Experienced', gp: '6.26M' },
        "Enlightened Journey": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Enter the Abyss": { points: 0, price: '$1.19', cat: 'Miniquest', gp: '6.26M' },
        "Ernest the Chicken": { points: 4, price: '$1.19', cat: 'Novice', gp: '6.26M' },
        "Ethically Acquired Antiquities": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Fairytale I - Growing Pains": { points: 2, price: '$1.47', cat: 'Intermediate', gp: '7.74M' },
        "Fairytale II - Cure a Queen": { points: 2, price: '$2.14', cat: 'Experienced', gp: '11.26M' },
        "Fallen From Grace": { points: 2, price: '$1.7', cat: 'Experienced', gp: '8.95M' },
        "Family Crest": { points: 1, price: '$1.02', cat: 'Experienced', gp: '5.37M' },
        "Family Pest": { points: 0, price: '$1.19', cat: 'Miniquest', gp: '6.26M' },
        "Fight Arena": { points: 2, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Fishing Contest": { points: 1, price: '$0.68', cat: 'Novice', gp: '3.58M' },
        "Forgettable Tale...": { points: 2, price: '$2.04', cat: 'Intermediate', gp: '10.74M' },
        "Freeing Evil Dave": { points: 1, price: '$1.02', cat: 'Miniquest', gp: '5.37M' },
        "Freeing King Awowogei": { points: 1, price: '$1.87', cat: 'Miniquest', gp: '9.84M' },
        "Freeing Pirate Pete": { points: 1, price: '$1.02', cat: 'Miniquest', gp: '5.37M' },
        "Freeing Sir Amik Varze": { points: 1, price: '$1.7', cat: 'Miniquest', gp: '8.95M' },
        "Freeing Skrach Uglogwee": { points: 1, price: '$2.04', cat: 'Miniquest', gp: '10.74M' },
        "Freeing the Goblin generals": { points: 1, price: '$1.02', cat: 'Miniquest', gp: '5.37M' },
        "Freeing the Lumbridge Guide": { points: 1, price: '$1.02', cat: 'Miniquest', gp: '5.37M' },
        "Freeing the Mountain Dwarf": { points: 1, price: '$1.02', cat: 'Miniquest', gp: '5.37M' },
        "Garden of Tranquillity": { points: 2, price: '$2.21', cat: 'Intermediate', gp: '11.63M' },
        "Gertrude's Cat": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Getting Ahead": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Ghosts Ahoy": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Goblin Diplomacy": { points: 5, price: '$0.51', cat: 'Novice', gp: '2.68M' },
        "Grim Tales": { points: 1, price: '$1.87', cat: 'Master', gp: '9.84M' },
        "Haunted Mine": { points: 2, price: '$1.19', cat: 'Experienced', gp: '6.26M' },
        "Hazeel Cult": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Heroes' Quest": { points: 1, price: '$1.87', cat: 'Experienced', gp: '9.84M' },
        "His Faithful Servants": { points: 0, price: '$1.7', cat: 'Miniquest', gp: '8.95M' },
        "Holy Grail": { points: 2, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "Hopespear's Will": { points: 0, price: '$1.87', cat: 'Miniquest', gp: '9.84M' },
        "Horror from the Deep": { points: 2, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Icthlarin's Little Helper": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Imp Catcher": { points: 1, price: '$0.51', cat: 'Novice', gp: '2.68M' },
        "In Aid of the Myreque": { points: 2, price: '$2.38', cat: 'Intermediate', gp: '12.53M' },
        "In Search of Knowledge": { points: 0, price: '$4.93', cat: 'Miniquest', gp: '25.95M' },
        "In Search of the Myreque": { points: 2, price: '$1.87', cat: 'Intermediate', gp: '9.84M' },
        "Into the Tombs": { points: 0, price: '$1.36', cat: 'Miniquest', gp: '7.16M' },
        "Jungle Potion": { points: 1, price: '$1.19', cat: 'Novice', gp: '6.26M' },
        "King's Ransom": { points: 1, price: '$1.7', cat: 'Experienced', gp: '8.95M' },
        "Land of the Goblins": { points: 2, price: '$2.72', cat: 'Experienced', gp: '14.32M' },
        "Legends' Quest": { points: 4, price: '$2.89', cat: 'Master', gp: '15.21M' },
        "Lost City": { points: 3, price: '$3.23', cat: 'Intermediate', gp: '17M' },
        "Lunar Diplomacy": { points: 2, price: '$2.89', cat: 'Experienced', gp: '15.21M' },
        "Mage Arena I": { points: 0, price: '$2.55', cat: 'Miniquest', gp: '13.42M' },
        "Mage Arena II": { points: 0, price: '$4.93', cat: 'Miniquest', gp: '25.95M' },
        "Making Friends with My Arm": { points: 2, price: '$1.36', cat: 'Master', gp: '7.16M' },
        "Making History": { points: 3, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Meat and Greet": { points: 1, price: '$1.36', cat: 'Experienced', gp: '7.16M' },
        "Merlin's Crystal": { points: 6, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Misthalin Mystery": { points: 1, price: '$1.19', cat: 'Novice', gp: '6.26M' },
        "Monk's Friend": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Monkey Madness I": { points: 3, price: '$7.65', cat: 'Master', gp: '40.26M' },
        "Monkey Madness II": { points: 4, price: '$9.52', cat: 'Grandmaster', gp: '50.11M' },
        "Mountain Daughter": { points: 2, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "Mourning's End Part I": { points: 2, price: '$1.87', cat: 'Master', gp: '9.84M' },
        "Mourning's End Part II": { points: 2, price: '$6.8', cat: 'Master', gp: '35.79M' },
        "My Arm's Big Adventure": { points: 1, price: '$1.7', cat: 'Experienced', gp: '8.95M' },
        "Nature Spirit": { points: 2, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Observatory Quest": { points: 2, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Olaf's Quest": { points: 1, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "One Small Favour": { points: 2, price: '$2.38', cat: 'Experienced', gp: '12.53M' },
        "Pandemonium": { points: 1, price: '$1.7', cat: 'Novice', gp: '8.95M' },
        "Perilous Moons": { points: 2, price: '$4.93', cat: 'Master', gp: '25.95M' },
        "Pirate's Treasure": { points: 2, price: '$0.85', cat: 'Novice', gp: '4.47M' },
        "Plague City": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Priest in Peril": { points: 1, price: '$1.19', cat: 'Novice', gp: '6.26M' },
        "Prince Ali Rescue": { points: 3, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Prying Times": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Rag and Bone Man I": { points: 1, price: '$1.7', cat: 'Novice', gp: '8.95M' },
        "Rag and Bone Man II": { points: 1, price: '$4.42', cat: 'Experienced', gp: '23.26M' },
        "Ratcatchers": { points: 2, price: '$3.91', cat: 'Intermediate', gp: '20.58M' },
        "Recipe for Disaster Fight": { points: 1, price: '$2', cat: 'Miniquest', gp: '10.53M' },
        "Recruitment Drive": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Regicide": { points: 3, price: '$2.38', cat: 'Experienced', gp: '12.53M' },
        "Romeo & Juliet": { points: 5, price: '$0.68', cat: 'Novice', gp: '3.58M' },
        "Roving Elves": { points: 1, price: '$1.7', cat: 'Experienced', gp: '8.95M' },
        "Royal Trouble": { points: 1, price: '$1.36', cat: 'Experienced', gp: '7.16M' },
        "Rum Deal": { points: 2, price: '$1.36', cat: 'Experienced', gp: '7.16M' },
        "Rune Mysteries": { points: 1, price: '$0.68', cat: 'Novice', gp: '3.58M' },
        "Scorpion Catcher": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Scrambled!": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Secrets of the North": { points: 2, price: '$3.91', cat: 'Master', gp: '20.58M' },
        "Shades of Mort'ton": { points: 3, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "Shadow of the Storm": { points: 1, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "Shadows of Custodia": { points: 2, price: '$1.7', cat: 'Experienced', gp: '8.95M' },
        "Sheep Herder": { points: 4, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Sheep Shearer": { points: 1, price: '$0.85', cat: 'Novice', gp: '4.47M' },
        "Shield of Arrav": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "Shilo Village": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Sins of the Father": { points: 2, price: '$3.74', cat: 'Master', gp: '19.68M' },
        "Skippy and the Mogres": { points: 0, price: '$1.02', cat: 'Miniquest', gp: '5.37M' },
        "Sleeping Giants": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Song of the Elves": { points: 4, price: '$8.84', cat: 'Grandmaster', gp: '46.53M' },
        "Spirits of the Elid": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Swan Song": { points: 2, price: '$2.04', cat: 'Master', gp: '10.74M' },
        "Tai Bwo Wannai Trio": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Tale of the Righteous": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Tears of Guthix": { points: 1, price: '$0.85', cat: 'Intermediate', gp: '4.47M' },
        "Temple of Ikov": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Temple of the Eye": { points: 1, price: '$1.87', cat: 'Intermediate', gp: '9.84M' },
        "The Ascent of Arceuus": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "The Blood Moon Rises": { points: 4, price: '$15', cat: 'Grandmaster', gp: '78.95M' },
        "The Corsair Curse": { points: 2, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "The Curse Of Arrav": { points: 2, price: '$5.95', cat: 'Master', gp: '31.32M' },
        "The Depths of Despair": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "The Dig Site": { points: 2, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "The Enchanted Key": { points: 0, price: '$2.21', cat: 'Miniquest', gp: '11.63M' },
        "The Eyes of Glouphrie": { points: 2, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "The Feud": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "The Final Dawn": { points: 3, price: '$7.65', cat: 'Master', gp: '40.26M' },
        "The Forsaken Tower": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "The Fremennik Exiles": { points: 2, price: '$2.21', cat: 'Master', gp: '11.63M' },
        "The Fremennik Isles": { points: 1, price: '$1.87', cat: 'Experienced', gp: '9.84M' },
        "The Fremennik Trials": { points: 3, price: '$2.21', cat: 'Intermediate', gp: '11.63M' },
        "The Frozen Door": { points: 0, price: '$10', cat: 'Miniquest', gp: '52.63M' },
        "The Garden of Death": { points: 1, price: '$2.21', cat: 'Intermediate', gp: '11.63M' },
        "The General's Shadow": { points: 0, price: '$1.87', cat: 'Miniquest', gp: '9.84M' },
        "The Giant Dwarf": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "The Golem": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "The Grand Tree": { points: 5, price: '$1.36', cat: 'Intermediate', gp: '7.16M' },
        "The Great Brain Robbery": { points: 2, price: '$1.7', cat: 'Experienced', gp: '8.95M' },
        "The Hand in the Sand": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "The Heart of Darkness": { points: 2, price: '$2.38', cat: 'Experienced', gp: '12.53M' },
        "The Ides of Milk": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "The Knight's Sword": { points: 1, price: '$0.85', cat: 'Intermediate', gp: '4.47M' },
        "The Lost Tribe": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "The Path of Glouphrie": { points: 2, price: '$1.19', cat: 'Experienced', gp: '6.26M' },
        "The Queen of Thieves": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "The Red Reef": { points: 2, price: '$2.89', cat: 'Experienced', gp: '15.21M' },
        "The Restless Ghost": { points: 1, price: '$0.51', cat: 'Novice', gp: '2.68M' },
        "The Ribbiting Tale of a Father and Son": { points: 1, price: '$1.02', cat: 'Novice', gp: '5.37M' },
        "The Slug Menace": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "The Tourist Trap": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Throne of Miscellania": { points: 1, price: '$2.38', cat: 'Experienced', gp: '12.53M' },
        "Tower of Life": { points: 2, price: '$1.7', cat: 'Novice', gp: '8.95M' },
        "Tree Gnome Village": { points: 2, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Tribal Totem": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Troll Romance": { points: 2, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "Troll Stronghold": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Troubled Tortugans": { points: 1, price: '$5.1', cat: 'Experienced', gp: '26.84M' },
        "Twilight's Promise": { points: 1, price: '$1.02', cat: 'Intermediate', gp: '5.37M' },
        "Underground Pass": { points: 5, price: '$3.4', cat: 'Experienced', gp: '17.89M' },
        "Vampyre Slayer": { points: 3, price: '$0.68', cat: 'Intermediate', gp: '3.58M' },
        "Wanted!": { points: 1, price: '$2.04', cat: 'Intermediate', gp: '10.74M' },
        "Watchtower": { points: 4, price: '$2.04', cat: 'Intermediate', gp: '10.74M' },
        "Waterfall Quest": { points: 1, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "What Lies Below": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
        "While Guthix Sleeps": { points: 5, price: '$9.35', cat: 'Grandmaster', gp: '49.21M' },
        "Witch's House": { points: 4, price: '$1.19', cat: 'Intermediate', gp: '6.26M' },
        "Witch's Potion": { points: 1, price: '$0.68', cat: 'Novice', gp: '3.58M' },
        "X Marks the Spot": { points: 1, price: '$0.68', cat: 'Novice', gp: '3.58M' },
        "Zogre Flesh Eaters": { points: 1, price: '$1.7', cat: 'Intermediate', gp: '8.95M' },
    };

    const RATE = 0.19; // 1M GP = 0.19 USDT
    const ACCOUNT_RATE = { normal: 1, ironman: 1.25, hcim: 1.45 };

    let activeAccount = 'normal';
    let sortBy = 'az';

    function usdtToGp(usdt) {
        return ((usdt / RATE) * 1000000);
    }

    function formatGp(gp) {
        if (gp >= 1000000) return (gp / 1000000).toFixed(2) + 'M GP';
        if (gp >= 1000) return (gp / 1000).toFixed(0) + 'K GP';
        return gp.toFixed(0) + ' GP';
    }

    /* Owner-set price override for a quest (stored under key "quest:<name>"). */
    function questOverride(name) {
        if (window.PakOwner && window.PakOwner.getPriceOverrides) {
            const o = window.PakOwner.getPriceOverrides();
            if (o['quest:' + name] != null) return Number(o['quest:' + name]);
        }
        return null;
    }

    function questDetail(name) {
        const q = QUESTS[name];
        if (!q) return null;
        const mult = ACCOUNT_RATE[activeAccount] || 1;
        const override = questOverride(name);
        const usdt = override != null ? override : parseFloat(q.price.replace('$', ''));
        const price = usdt * mult;
        const reqMap = {
            'Starter': 'Level 3+ · No major skill requirements',
            'Novice': 'Level 15+ combat · Low skill reqs',
            'Intermediate': 'Level 40+ combat · Mid-level skill reqs',
            'Experienced': 'Level 70+ combat · High skill reqs',
            'Master': 'Level 90+ combat · High skill reqs + prerequisites',
            'Grandmaster': 'Level 100+ combat · Maxed stats recommended + many prerequisites',
            'Miniquest': 'Varies · Check quest requirements'
        };
        return {
            name: name,
            cat: q.cat,
            points: q.points,
            price: price,
            priceUsdt: usdt,
            priceGp: usdtToGp(usdt),
            req: reqMap[q.cat] || reqMap['Miniquest']
        };
    }

    function openDetailModal(name) {
        const detail = questDetail(name);
        if (!detail) return;
        const modal = document.getElementById('quest-modal');
        const body = document.getElementById('quest-modal-body');
        if (!modal || !body) return;
        body.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                <span class="badge" style="background:var(--bg-soft); color:var(--accent);">${detail.cat}</span>
                <small style="color:var(--text-muted);">${detail.points} QP</small>
            </div>
            <h3 style="font-size:1.4rem; margin-bottom:14px; font-weight:800;">${detail.name}</h3>
            <div class="q-detail-section">
                <h4>Requirements</h4>
                <p>${detail.req}</p>
            </div>
            <div class="q-detail-section">
                <h4>Service Details</h4>
                <ul style="padding-left:18px; color:var(--text); line-height:1.8;">
                    <li>Manual, hand-completed by an experienced player</li>
                    <li>All rewards claimed (rewards choice is yours)</li>
                    <li>Progress updates throughout the quest</li>
                    <li>Completed on <b>${activeAccount === 'normal' ? 'Normal' : activeAccount === 'ironman' ? 'Ironman' : 'Hardcore Ironman'}</b> account type</li>
                </ul>
            </div>
            <div class="q-detail-price">
                <span style="font-size:1.5rem; font-weight:800; color:var(--gold);">$${detail.price.toFixed(2)}</span>
                <span style="color:var(--text-muted); font-size:0.95rem;">≈ ${formatGp(detail.priceGp)} <small>(1M GP = $${RATE})</small></span>
            </div>
            <button class="btn btn-primary" style="width:100%; margin-top:14px;" onclick="PakQuests.addToCart('${name.replace(/'/g, "\\'")}', '$${detail.price.toFixed(2)}')">
                Add to Cart
            </button>`;
        modal.style.display = 'flex';
    }

    function renderQuests(filterCategory = 'All', searchQuery = '') {
        const grid = document.getElementById('product-grid');
        if (!grid) return;

        grid.innerHTML = '';
        let count = 0;

        let entries = Object.keys(QUESTS).map(name => {
            const mult = ACCOUNT_RATE[activeAccount] || 1;
            const override = questOverride(name);
            const base = override != null ? override : parseFloat(QUESTS[name].price.replace('$', ''));
            return { name, quest: QUESTS[name], price: base * mult };
        });

        entries = entries.filter(({ name, quest }) => {
            if (filterCategory !== 'All' && quest.cat !== filterCategory) return false;
            if (searchQuery && !name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
            return true;
        });

        if (sortBy === 'az') entries.sort((a, b) => a.name.localeCompare(b.name));
        else if (sortBy === 'za') entries.sort((a, b) => b.name.localeCompare(a.name));
        else if (sortBy === 'price-asc') entries.sort((a, b) => a.price - b.price);
        else if (sortBy === 'price-desc') entries.sort((a, b) => b.price - a.price);
        else if (sortBy === 'points-desc') entries.sort((a, b) => b.quest.points - a.quest.points);

        entries.forEach(({ name, quest, price }) => {
            count++;
            const card = document.createElement('div');
            card.className = 'card product-card';
            card.style.padding = '16px';
            card.style.display = 'flex';
            card.style.flexDirection = 'column';
            card.style.justifyContent = 'space-between';

            card.innerHTML = `
                <div>
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                        <span class="badge" style="background:var(--bg-soft); color:var(--accent);">${quest.cat}</span>
                        <small style="color:var(--text-muted);">${quest.points} QP</small>
                    </div>
                    <h3 style="font-size:1.05rem; margin-bottom:12px; font-weight:700;">${name}</h3>
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:10px;">
                    <div style="display:flex; flex-direction:column;">
                        <b style="font-size:1.2rem; color:var(--gold);" data-edit-price="quest:${name}">$${price.toFixed(2)}</b>
                        <small style="color:var(--text-muted); font-size:0.78rem;">≈ ${formatGp(usdtToGp(price))}</small>
                    </div>
                    <button class="btn btn-ghost btn-sm" onclick="PakQuests.openDetailModal('${name.replace(/'/g, "\\'")}')">View</button>
                    <button class="btn btn-primary btn-sm" onclick="PakQuests.addToCart('${name.replace(/'/g, "\\'")}', '$${price.toFixed(2)}')">
                        Add to Cart
                    </button>
                </div>
            `;
            grid.appendChild(card);
        });

        if (count === 0) {
            grid.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:40px; color:var(--text-muted);">No quests found matching your selection.</div>`;
        }
    }

    function initFilters() {
        const filterBar = document.getElementById('filter-bar');
        if (!filterBar) return;

        const categories = ['All', 'Miniquest', 'Novice', 'Intermediate', 'Experienced', 'Master', 'Grandmaster'];
        filterBar.innerHTML = '';

        categories.forEach(cat => {
            const btn = document.createElement('button');
            btn.className = `btn btn-ghost btn-sm ${cat === 'All' ? 'active' : ''}`;
            btn.textContent = cat;
            btn.style.marginRight = '6px';
            btn.style.marginBottom = '6px';
            btn.onclick = (e) => {
                document.querySelectorAll('#filter-bar button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderQuests(cat, document.getElementById('quest-search-input')?.value || '');
            };
            filterBar.appendChild(btn);
        });
    }

    function initAccountToggle() {
        const toggle = document.getElementById('q-account-toggle');
        if (!toggle) return;
        toggle.querySelectorAll('.q-act-btn').forEach(btn => {
            btn.onclick = () => {
                toggle.querySelectorAll('.q-act-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                activeAccount = btn.getAttribute('data-act');
                const activeCat = document.querySelector('#filter-bar button.active')?.textContent || 'All';
                renderQuests(activeCat, document.getElementById('quest-search-input')?.value || '');
            };
        });
    }

    function initSort() {
        const sort = document.getElementById('quest-sort-select');
        if (!sort) return;
        sort.addEventListener('change', () => {
            sortBy = sort.value;
            const activeCat = document.querySelector('#filter-bar button.active')?.textContent || 'All';
            renderQuests(activeCat, document.getElementById('quest-search-input')?.value || '');
        });
    }

    function addToCart(questName, price) {
        if (window.PakSquadCart && window.PakSquadCart.addItem) {
            window.PakSquadCart.addItem({ name: questName, price: price, category: 'Quests' });
        } else {
            alert(`Added ${questName} (${price}) to your cart!`);
        }
    }

    document.addEventListener("DOMContentLoaded", () => {
        initFilters();
        initAccountToggle();
        initSort();
        renderQuests();

        const searchInput = document.getElementById('quest-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                const activeCat = document.querySelector('#filter-bar button.active')?.textContent || 'All';
                renderQuests(activeCat, e.target.value);
            });
        }

        const closeBtn = document.getElementById('quest-modal-close');
        const modal = document.getElementById('quest-modal');
        if (closeBtn && modal) {
            closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
            modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
        }

        document.addEventListener('paksquad-settings-loaded', () => {
            const activeCat = document.querySelector('#filter-bar button.active')?.textContent || 'All';
            renderQuests(activeCat, document.getElementById('quest-search-input')?.value || '');
        });
    });

    window.PakQuests = {
        QUESTS: QUESTS,
        renderQuests: renderQuests,
        addToCart: addToCart,
        openDetailModal: openDetailModal
    };
})();