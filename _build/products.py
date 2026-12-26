SPEC = [
 ["GM-C4A","4-cup carrier","217 x 217 x 48","40 g","Regular cups"],
 ["GM-C4B","4-cup carrier, deep","220 x 220 x 55","42 g","Large and iced cups"],
 ["GM-C22","2x2 cup carrier","230 x 182 x 48","38 g","Four cups, slim footprint"],
 ["GM-C2A","2-cup carrier","190 x 108 x 45","20 g","Regular cups"],
 ["GM-C2B","2-cup carrier, wide","222 x 117 x 48","22 g","Large cups"],
 ["GM-C2D","2-cup detachable","234 x 110 x 45","22 g","Splits into two single holders"],
 ["GM-FT2","Food and 2-cup tray","260 x 225 x 45","45 g","Meal box plus two drinks"],
 ["GM-PN1","Produce punnet","140 x 125 x 70","30 g","Mushrooms, berries, cherry tomatoes"]]
RANGE = [
 ["scene-cup","GM-PC","Paper cups","Single wall 4 to 20 oz, juice cups 12 to 32 oz, ripple cups. White, kraft or printed.","0.10"],
 ["scene-sleeve","GM-SL","Cup sleeves and lids","Kraft sleeves for 8 oz and 10 to 16 oz cups. Reclosable lids, black or white.","0.07"],
 ["scene-noodlebox","GM-KS","Kraft noodle boxes","8, 16, 26 and 32 oz fold-top boxes for noodles, rice and wok dishes.","0.28"],
 ["scene-lunchbox","GM-KL","Kraft lunch boxes","120 to 195 mm, with or without a window. Grease resistant.","0.30"],
 ["scene-kraftbowl","GM-KB","Kraft soup and salad bowls","12 to 24 oz kraft bowls with matching lids, hot or cold.","0.27"],
 ["scene-handlebox","GM-FB","Fried chicken boxes","Kraft food boxes from 100 g to 1 kg, with carry-handle options.","0.30"],
 ["scene-bag","GM-PB","Kraft paper bags","Flat and twisted-handle bags in many sizes, brown or white.","0.16"],
 ["scene-fibercontainer","GM-FC","Molded fibre containers","Hinged 6 x 4 to 9 x 6 in, clamshells 8 and 9 in, 2 and 3 compartment lunch boxes.","0.24"],
 ["scene-fiberbowl","GM-FW","Molded fibre bowls","8 to 32 oz, burrito bowls 18 and 26 oz, square bowls, with dome lids.","0.18"],
 ["scene-fibertray","GM-FP","Fibre plates and trays","Round plates 7 to 10 in, oval and square plates, sushi trays.","0.11"],
 ["scene-woodcutlery","GM-WC","Wooden cutlery","Forks, knives and spoons, bulk or wrapped, plus stirrers, skewers and chopsticks.","0.05"],
 ["scene-alu","GM-AL","Aluminium containers","250 cc to 3,650 cc, round, rectangular and compartment, with lids.","0.36"]]

# The full range, grouped the way it was presented to buyers.
# key, menu name, title, Goldman code, picture, line, claim, [(product, sizes and options)]
FIBRE = WOOD = 'Compostable in 60 to 90 days'
CATALOG = [
 ('hot-cups', 'Hot cups', 'Hot paper cups', 'GSP-HC', 'scene-hotcups', 'Plain, embossed, ripple and double wall. Ideal for cafes, kiosks and events.', '', [
   ('Single wall, kraft', '4, 8, 12 and 16 oz'), ('Single wall, white or printed', '2.5, 4, 6, 6.5, 7, 8, 9, 10, 12, 16 and 20 oz'), ('Cups with handle, white or printed', '7 and 9 oz'),
   ('Embossed wall, white', '8, 12 and 16 oz'), ('Double wall, kraft, white, black or printed', '4, 8, 12 and 16 oz'), ('Ripple wall, kraft', '4, 8, 10, 12 and 16 oz'), ('Ripple wall, white', '4, 8, 10, 12 and 16 oz'),
   ('Ripple wall, black', '4, 8, 12 and 16 oz'), ('Ripple wall, printed', '4, 8, 10, 12, 16 and 20 oz'), ('Qahwa cups, white or printed', '2.5 oz'), ('Cone water cups, white', '4 oz')]),
 ('cold-cups', 'Cold cups', 'Cold cups', 'GSP-CC', 'scene-coldcups', 'Tall paper cups for juice, iced coffee and smoothies, plus clear PET-free cups on request.', '', [
   ('Paper cold cups, white', '12, 16, 22, 30 and 32 oz'), ('Paper cold cups, printed', '12, 16, 22 and 32 oz'), ('Clear PET-free cold cups', 'Tell us the size you need and we confirm it in your quotation')]),
 ('straws', 'Straws', 'Paper straws', 'GSP-PS', 'scene-straws', 'Durable and moisture resistant. A direct replacement for plastic straws.', '', [
   ('White', '6, 7, 8 and 10 mm'), ('White, individually wrapped', '6, 7, 8 and 10 mm'), ('Striped aqua, black, blue, green, purple or red', '6 mm'), ('Other widths', '4 to 12 mm on request')]),
 ('lids', 'Lids, sleeves, carriers', 'Lids, sleeves and carriers', 'GSP-LC', 'scene-sleeve', 'Everything that keeps a drink closed, cool to hold and easy to carry.', '', [
   ('Reclosable lids, black or white', 'For 4, 8, 12 and 16 oz cups'), ('Flat lids for cold cups', 'For 12, 16, 22 and 30 oz cups'), ('Kraft cup sleeves', 'For 8 oz, and for 10, 12 and 16 oz'), ('Cup carriers with handle, white or printed', '2 and 4 cups'), ('Corrugated kraft cup holders', '2 and 4 cups'), ('Recycled pulp cup carriers', '2 and 4 cups, sizes in the table below')]),
 ('plates', 'Plates', 'Eco plates', 'GSP-PP', 'scene-plates', 'Round, square and oval. Sturdy for outdoor dining, festivals and events.', FIBRE, [
   ('Round fibre plates', '7, 9 and 10 in'), ('Round fibre plate, 3 compartments', '10 in'), ('Square fibre plates', '6, 8 and 10 in'), ('Oval fibre plates', '9 x 6.5, 10 x 8 and 12 x 10 in'), ('Rectangular fibre plate', '10 x 5 in'), ('Fibre meal tray, 5 compartments', '8.5 x 12.5 in'), ('Fibre sushi trays', '4 sizes'), ('Dome lids', 'For square, oval and 9 in plates'), ('Light paper plates, white (paper, not molded fibre)', '7 and 9 in')]),
 ('trays', 'Food trays and packs', 'Food trays and packs', 'GSP-TR', 'scene-trays', 'Boat trays, die-cut trays, burger boxes and combo packs, farm to table ready.', '', [
   ('Boat trays, kraft', 'Small, medium and large'), ('Boat trays, white', 'Small and large'), ('Boat trays, red check', '7 sizes'), ('Fluted kraft trays', '130 x 91 to 270 x 170 mm'), ('Open-side trays and baguette trays', '7 to 10 in'), ('Burger boxes, kraft, white or printed', 'Single, double and large'), ('Hot dog and wrap boxes', 'With or without window'), ('Fries pouches and scoops', 'Small and large, 12 and 16 oz'), ('Chip boxes and snack boxes', 'Kraft flute'), ('Dinner boxes and kids meal boxes', 'Small and medium'), ('Meal boxes, 3-ply', '350 x 260 x 60 and 445 x 290 x 80 mm')]),
 ('boxes', 'Kraft boxes', 'Kraft boxes', 'GSP-KB', 'scene-lunchbox', 'Lunch, noodle, salad, sandwich and carry boxes for takeaway and delivery.', '', [
   ('Lunch boxes, with or without window', '120, 150, 180 and 195 mm'), ('Takeaway boxes', '22, 32, 36, 56 and 72 oz'), ('Square noodle boxes', '8, 16, 26 and 32 oz'), ('Rectangular containers', '500, 650, 750 and 1,000 ml'), ('Salad boxes with window, square', '105, 125, 140 and 160 mm'), ('Salad box with window, rectangular', '17 x 11 cm'), ('Sandwich wedges', 'Single, double and large'), ('Long sandwich boxes with window', '1 size'), ('Carry packs with handle', 'Small and large'), ('Fried chicken and food boxes', '100 g to 1 kg'), ('Pillow packs', '114 x 227 x 44 mm'), ('Window boxes', '11 sizes, 13 x 12 to 30 x 14 cm')]),
 ('bowls', 'Bowls', 'Paper bowls', 'GSP-BW', 'scene-kraftbowl', 'For soup, salad, noodles, rice and pasta. Matching lids available.', '', [
   ('Kraft salad bowls', '20, 26, 31, 32, 37 and 45 oz'), ('Kraft pasta and soup bowls', '12, 16, 20 and 24 oz'), ('Noodle bowls with paper lid, kraft or white', '8, 12, 16, 26 and 32 oz'), ('White soup bowls', '250, 400, 500, 750, 900 and 1,100 ml'), ('White salad bowls', '20, 26 and 32 oz'), ('White pail boxes', '16, 26 and 32 oz'), ('Kraft portion cups', '60, 90 and 120 ml')]),
 ('fibre', 'Molded fibre', 'Molded fibre containers and bowls', 'GSP-MF', 'scene-fibercontainer', 'Sturdy plant-fibre containers for hot and oily food.', FIBRE, [
   ('Round bowls', '8, 12, 16, 18 and 32 oz'), ('Burrito bowls', '18 and 26 oz'), ('Wide rim bowls', '12, 24 and 32 oz'), ('Square bowls', '16, 24, 32 and 40 oz'), ('Shallow and deep round bowls', '24, 32 and 40 oz'), ('Hinged containers', '6 x 4, 7 x 5 and 9 x 6 in'), ('Clamshells', '8 x 8 and 9 x 9 in'), ('Lunch boxes', '2 and 3 compartments'), ('Burger box', '6 in'), ('Multi-purpose containers', '12, 16, 24 and 32 oz'), ('Food containers', '450, 550, 650, 750 and 1,000 ml'), ('Food container, 5 compartments', '1 size'), ('Portion cups', '1 and 2 oz')]),
 ('cutlery', 'Cutlery', 'Eco cutlery sets', 'GSP-EC', 'scene-woodcutlery', 'Wooden and plant-based spoons, forks and knives.', '', [
   ('Wooden spoons, forks and knives', 'Loose or individually wrapped'), ('Wooden cutlery set, wrapped', 'Spoon, fork and knife'), ('Wooden ice cream spoons', '9.5 cm'), ('Plant-based spoons, forks and knives', 'Standard and heavy duty'), ('Plant-based cutlery set', 'Spoon, fork, knife and napkin'), ('Wooden coffee stirrers', '14, 17 and 19 cm, loose or wrapped')]),
 ('wood', 'Wood and bamboo', 'Wooden boats, cones and skewers', 'GSP-WD', 'scene-woodware', 'Natural serving pieces for canapes, catering and hotels.', WOOD, [
   ('Wooden boat trays', '80 x 45, 170 x 97, 220 x 115 and 245 x 115 mm'), ('Wooden cones', '85 x 60, 125 x 85 and 180 x 130 mm'), ('Bamboo skewers', '15, 20, 25 and 30 cm'), ('Flag, knotted and ring skewers', '9 to 20 cm'), ('Barbecue skewers and kebab sticks', '10 in, 12 in and 50 cm'), ('Bamboo chopsticks, wrapped', '23 and 24 cm'), ('Toothpicks and picks', 'Plain, mint and wrapped')]),
 ('tubs', 'Ice cream, popcorn, buckets', 'Ice cream bowls, popcorn tubs and buckets', 'GSP-TB', 'scene-tubs', 'For cinemas, dessert bars, fried chicken shops and events.', '', [
   ('Ice cream bowls, white, kraft or printed', '80, 120, 250, 400 and 500 ml'), ('Popcorn tubs', '24, 32, 46, 64, 85 and 130 oz'), ('Chicken buckets, white or printed', '64, 85, 130 and 170 oz')]),
 ('bakery', 'Pizza and bakery', 'Pizza, cake and bakery', 'GSP-BK', 'scene-bakery', 'Boxes, bases, moulds and wraps for pizzerias, bakeries and home bakers.', '', [
   ('Pizza boxes, brown, white or printed', '22, 28 and 33 cm'), ('Pizza box liners', 'Small, medium and large'), ('Cake boxes, white or printed', '15, 20, 25, 30 and 35 cm'), ('Kraft cake boxes, round window', '20, 25, 30 and 35 cm'), ('Sweet boxes with window, lined, gold or white', '15 x 10 to 25 x 25 cm'), ('Kraft cake bases', '9 x 9 to 27 x 27 cm'), ('Cake boards', 'Round and square, 6 to 14 in'), ('Baking moulds and muffin trays', 'Round, rectangular, panettone and shapes'), ('Paper cake cups and tulip cups', 'White and brown'), ('Paper doilies', 'Round, rectangular and oval, 3.5 to 16.5 in'), ('Baking paper, sandwich and burger wraps', 'Sheets and rolls')]),
 ('bags', 'Paper bags', 'Paper bags', 'GSP-PB', 'scene-bag', 'Plain or printed with your brand, for takeaway, bakery and retail.', '', [
   ('Twisted handle bags, brown or white', '24 x 12 x 31 to 38 x 14 x 40 cm'), ('Flat handle bags, brown or white', '24 to 38 cm wide'), ('Die-cut handle bags', '24 to 38 cm wide'), ('Square bottom bags, brown or white', '12 to 25 cm wide'), ('Flat paper bags', 'No. 0 to No. 7'), ('Bakery bags with window', '6 sizes'), ('Pocket wraps, plain or printed', 'Small and large'), ('Shawarma and cookie bags', '2 sizes'), ('Stand pouches and tin tie bags with window', '9 to 23 cm wide')]),
 ('foil', 'Aluminium', 'Aluminium containers and foil', 'GSP-AL', 'scene-alu', 'Heat-safe trays for baking, catering and chilled meals.', '', [
   ('Rectangular containers with lids', '250 to 3,650 cc'), ('Compartment containers', '2 and 3 sections'), ('Round containers and bowls', '18 cm and other sizes'), ('Platters, oval and round', '14 to 22 in'), ('Pots with hood', '9, 21, 25, 29, 34 and 39 cm'), ('Foil rolls and pop-up sheets', '30 and 45 cm')]),
 ('produce', 'Punnets and cartons', 'Punnets, cartons and napkins', 'GSP-PC', 'scene-punnet', 'From the farm to the delivery van.', '', [
   ('Recycled pulp produce punnet', '140 x 125 x 70 mm'), ('Kraft fluted punnets with window', '100, 250 and 500 g'), ('Kraft fluted punnets', '1 kg, with or without handle'), ('Multi-purpose cartons, 3-ply', '200 x 200, 300 x 200 and 500 x 300 mm'), ('Corrugated shipping cartons, 5-ply', '400 to 710 mm'), ('Brown paper napkins', '42 x 32 cm')]),
]

# End of life for every product line above, in the same order.
# c compostable, b biodegradable, r recyclable, n plastic lid (not compostable), q confirmed on request
TAGS = {'hot-cups': 'rrrrrrrrrbq', 'cold-cups': 'rrq', 'straws': 'bbbb', 'lids': 'nnbbbb', 'plates': 'cccccccnc', 'trays': 'rrrrrrrrrrq', 'boxes': 'rrrrrrrrrrrr', 'bowls': 'rrrrrrr',
 'fibre': 'ccccccccccccc', 'cutlery': 'cccccc', 'wood': 'ccccccc', 'tubs': 'rrr', 'bakery': 'cqrrrrqqqcq', 'bags': 'cccccqccq', 'foil': 'rrrrrr', 'produce': 'brrrrq'}
GROUPTAG = {'hot-cups': 'r', 'cold-cups': 'r', 'straws': 'b', 'plates': 'c', 'trays': 'r', 'boxes': 'r', 'bowls': 'r', 'fibre': 'c', 'cutlery': 'c', 'wood': 'c', 'tubs': 'r', 'bags': 'c', 'foil': 'r'}
LABEL = {'c': 'Compostable', 'b': 'Biodegradable', 'r': 'Recyclable', 'n': 'Not compostable', 'q': 'Ask us'}
FEATURES = {'hot-cups': 'Food grade paper. Leak proof, strong and sturdy, for hot and cold use.', 'cold-cups': 'Food grade paper. Leak proof, strong and sturdy.', 'straws': 'Food grade paper, strong and sturdy.', 'lids': 'Food grade. Lids are plastic. Sleeves and carriers are paper.',
 'plates': 'Food grade molded fibre. Microwavable, grease and leak proof, for hot and cold food.', 'trays': 'Food grade kraft paper, strong and sturdy.', 'boxes': 'Food grade kraft paper, strong and sturdy. Lunch, square and takeaway boxes are lined, so they are also leak proof.', 'bowls': 'Food grade paper. Leak proof, strong and sturdy, for hot and cold food.',
 'fibre': 'Food grade molded fibre. Microwavable, grease and leak proof, for hot and cold food.', 'cutlery': 'Food grade wood or plant-based material, strong and sturdy, for hot and cold food.', 'wood': 'Food grade wood and bamboo, strong and sturdy, for hot and cold food.', 'tubs': 'Food grade paper, strong and sturdy. Ice cream bowls and popcorn tubs are leak proof.',
 'bakery': 'Food grade paper and board. Sweet boxes are lined.', 'bags': 'Food grade paper, strong and sturdy.', 'foil': 'Food grade aluminium. Lightweight and safe for the refrigerator.', 'produce': 'Recycled pulp, kraft paper and corrugated board.'}
for g in CATALOG: assert len(TAGS[g[0]]) == len(g[7]), (g[0], len(TAGS[g[0]]), len(g[7]))

# Extra pictures for the gallery of each group
VIEWS = {'hot-cups': [('scene-sleeve', 'Kraft cup with sleeve and lid')], 'cold-cups': [('scene-cup', 'White cold cup beside a hot cup')], 'lids': [('scene-carrier', 'Recycled pulp carrier with four cups')],
 'plates': [('scene-fibertray', 'Molded fibre sushi tray')], 'trays': [('scene-combo', 'Food and cup tray with fries')], 'boxes': [('scene-noodlebox', 'Kraft noodle box'), ('scene-handlebox', 'Kraft carry box with handle')],
 'bowls': [('scene-fiberbowl', 'White soup bowl')], 'fibre': [('scene-fibertray', 'Molded fibre sushi tray')], 'produce': [('scene-berries', 'Recycled pulp punnet with strawberries')]}
