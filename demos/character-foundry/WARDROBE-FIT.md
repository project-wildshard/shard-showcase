# Wildshard wardrobe fit study

## What is wrong with the current outfits

The figure is not the same as the clothing silhouette. Several current tunics trace a circular volume around the rib cage; shoulders are exaggerated to hide fit errors; coat tails rest several centimetres outside the legs and migrate apart with each thigh. Dark edge bands exaggerate this mass. Making all those meshes 10% smaller would keep the same construction errors and introduce more intersections.

## Shipped benchmarks

| Reference | Observable feature or documented technique | What to apply in Wildshard |
| --- | --- | --- |
| [FFXIV Bergsteiger's Attire](https://store.finalfantasyxiv.com/ffxivstore/en-us/product/660) ([publisher's multi-body image](https://onlinestore-img.finalfantasyxiv.com/onlinestore/item/ef7889f4bf6a4d3ce3900ee2e1c25a2a101c62f9779d350681ae68a5a05e0bbe/0066/c62dc1e081ed443e2b828cf2f5d2d89f4622cfab8a60f76f90760442c49e4b1c_sub3_detail.jpg)) | The torso reads as a wearable tunic: inset shoulder, fitted inner sleeve, distinct cuff, leather girdle, shadow under the overlap. The fabric doesn't consume the underlying figure on different body builds. | An outdoor garment starts with an actual shoulder and side seam. Put the allowance into elbows and the chest, not a broad hard shell. |
| [FFXIV character art team, CEDEC](https://cedec.cesa.or.jp/2023/session/detail/s64018abc633ce.html) and [their wrinkle examples](https://cgworld.jp/feature/202109-costumes3.html) | Square Enix uses an original pattern library informed by apparel experience. Its team shows how a fold drawn on the front can vanish at three-quarter view, and how one intentional fold under a belt looks better than repeated peaks of equal strength. | Build front and back as fitted panels with a real edge. Place folds at tension and support points (elbow, waist, hem), not evenly spaced noise. Check oblique and rear views before moving on. |
| [FFXVI modeling team workflow](https://cgworld.jp/article/202309-cgw301-ff16-02.html) ([developer talk](https://cedec.cesa.or.jp/2023/session/detail/s641bf182ba99e.html)) | The team documented garment patterns in Marvelous Designer, remeshing, sculpting major detail, and using tiled surface material for fine detail. The visual separation of soft, leather and rigid layers is legible on Clive without treating them as equally thick. | First fit the woven shell, then add only the rigid parts that serve the outfit. Use visual material and thickness differences rather than making cloth as deep as plate. |
| [Black Desert outfit overlap note](https://blackdesert.pearlabyss.com/Asia/en-us/News/Notice/Detail?_boardNo=6497) | Pearl Abyss documents cases in which sleeves shorten or a glove and garment intentionally share a part to prevent overlap. It does not solve every combination by making every piece wider. | Explicitly own cuff/shoulder transitions. Use trimmed or mutually exclusive versions for actual overlap, while still testing mixed outfits. |

These cited production techniques are specific to each team's work. The Wildshard rebuild does not claim to use their tools or reproduce any of their assets.

## Whitepass: prototype one pattern fitted to four bodies

- Take a torso cross section from the real fitted body at multiple heights and directions. Smooth the sample while preserving distinct chest, back, and waist measurements.
- Draft four shell panels from that profile with a modest fit allowance, a sleeve cap tied to the arm envelope, and a separate rolled collar. Keep the one dominant folded crease near the belt and allow the front closure to overlap independently.
- A small utility shoulder pad can carry a strap while keeping the normal body width. Remove the stock armor-like outboard shape; match palette and material, not the armor silhouette.
- Finish jacket length around the hip crease; for the long variant, use flatter panels that hang nearer each leg and allow fabric movement where they split.
- First acceptance pass: same scale and camera, all four bodies, front/side/back and walking. Check that folds are visible from the side, clavicle and hips aren't intersecting, a separate shoulder piece does not expand the footprint unnaturally, and pants and boot contacts remain valid. Do not turn an isolated attractive front view into a quality verdict.

## What changed in the working prototype

- The Whitepass jacket and coat now use 25 cross-sections of each fitted torso. A pattern varies by height and direction so a wide chest and a narrow waist are not made from one oversized panel. Four cut panels carry separate seam edges.
- The heavy rectangular pads were replaced with sewn sleeve reinforcements. In the first matched three-quarter captures (same camera, outfit and body), the shoulders read about **18–23% narrower** across Orin, Mira and Bram. This is a screen-space silhouette comparison across the shoulder band, not anatomical measurements or a quality rating.
- The fit trial exposed a real integration defect: a fitted jacket no longer hides the separate bulky arming top on the two feminine bodies. The fix is a fitted opaque outer layer with no duplicate graphic top beneath it, plus explicit pelvis-to-jacket allowance; it is not another enlargement of the entire torso.
- The next fit sample uses a continuous upper-to-forearm sleeve, with folds induced on the compressed side as the elbow bends. This is lightweight deformation on the existing rig, not a claim that Wildshard now has full cloth simulation.
- Remaining before a visual-ready result: eliminate residual shoulder/hip intersections, check every body and several gaits, make pockets/flaps physically believable, and apply what holds up to Eclipsed Sun without copying the alpine silhouette.

## Fit pass two: movement and distinct garment silhouettes

- Whitepass pants and boots use slimmer layered profiles, localized ankle creases, and an inset lace facing rather than bulky cuff fur and separate loops on the boot. The draft keeps the established sole height.
- Eclipsed Sun now uses a diagonal desert wrap with one small flank guard and a tensioned belt that tracks the jacket. The fabric covers the upper arm; both shoulders no longer carry the same stack of metal. The boot has an asymmetric diagonal closure rather than a second shin shield. These are different pattern and construction decisions, not color variants.
- Hem panels stay attached at the sewn waist, follow walking gradually toward the hem, and preserve their original fabric coordinates. The visible weave stays anchored when sleeves bend and robes move, rather than sliding over animated positions.

- The Carillon jacket now uses a measured four-panel velvet bodice with an embroidered bell motif, in place of round metal tubes attached above a thick liner. Its shoulder ornament remains asymmetrical, and the velvet has a separately tuned grazing sheen.
- The neckline mask was adjusted on fitted styles so visible skin still extends below open collars. Wrist pieces now follow actual wrist cross-sections, with extra allowance only when worn over a sleeve.
- The Eclipsed Sun robe panels are sewn to the jacket and make local clearance over the trouser section in the posed thigh's coordinate space. The correction leaves the waist and side edges pinned and does not enlarge the entire garment. Check this at the foot plant and at forward knee extension, not only in standing poses.

## Mixed layers: keep the seam, assign the visible region

[Warhorse's GDC case study, slides 24–26](https://media.gdcvault.com/gdc2025/Slides/Molnar_Gabor_Dressed_to_Quest.pdf#page=24) describes dividing clothes by body region, standardizing seams and authoring which layer owns each region. Foundry uses that approach at one explicitly proven seam: the Whitepass tailored sleeve stops under Bastion's continuous gauntlet liner when that exact glove is equipped. Light gloves keep the full sleeve, and removing the plate restores it. The shoulder and elbow geometry, and the skin under exposed regions, are not resized or globally suppressed. Treat new glove types as uncovered until their liner and the smallest/largest bodies are verified.

## Mirror Duelist: open collar and tailored waist

The jacket and coat use an open, two-ended collar sewn from the actual garment edge. The rear stands away from the nape, while the front ends lie flat instead of projecting out from a padded ring. Coat lapels follow the torso with pick stitching. The waist binding covers the join to the skirt panels, and the plates on the two shoulders sit closer to the sleeve.

## Storm Lancer: waxed riding clothes beneath small guards

The old garment put fourteen raised chest strips over a large torso block plus triple shoulder shells. The rider now wears a fitted waxed jacket with an overlapping sewn storm flap. Three shallow guards cover the sternum and only the lead shoulder takes rigid plates. The coat uses a raised back collar, joined waist and two moving skirt panels; the trousers use continuous knees, with a small thigh reinforcement on one side. Leather gaiters, stitched toes and close-fitted wrist bracers replace the broad rings further down.

## Tide Physician: working linen and a waxed apron

The physician's field tunic is four panels cut over the tailored frame, with a washable diagonal bib, a stitched pocket and a small support sling. The coat uses a pressed closure and a low back collar instead of piled lapels. The long panels hang from a fitted waist and clear moving knees; instruments sit in the pocket or on the belt, not in front of an empty space. Both gloves follow the native hand and wrist, so there is no separate rigid shell spanning finger joints.

## Ivory Arbiter: court coat and compact armour

The two breastplate pieces sit over an actual fitted undercoat. Small shell guards leave the shoulder pivot free. The court coat uses a single embroidered silk stole and a low back collar, with two attached moving skirts. Armored trousers keep their reinforcement over the outside thigh and a separate knee cup; slim greaves and close-fitted wrists replace broad ornamental cylinders.

## Ink Cartographer: ordinary clothes with job-specific details

The field jacket keeps two flat map pockets instead of four attached satchels. One chart case stays lashed to the shoulder gear. The travelling coat has a stitched compass badge, a slim centre opening and split waxed-canvas tails. Continuous trousers and fitted wrists stay close to the rig; the boots have a stitched toe piece, independent laces and a cloth dust gaiter.

## Star Archivist: small brocade areas read better than a patterned shell

The field jacket uses an inset woven star chart and a suspended lens. The capelet hangs over the back and one shoulder, with a deliberate front gap. The robe carries a separate crossing swath of patterned cloth, a sewn waist and two moving tails. Smaller pattern areas on gloves and boots repeat the material without turning every piece into bright metal.

## Hollow Monk: soft layers, not armor

The diagonal wrap, biased prayer scarf and textile knots stay clear of the short sleeves. The robe hangs from its belt in short flat panels; the hand and shin bindings keep their volume near the surface instead of adding separate rigid guards. Simple lapped leather straps hold the pilgrim shoes over a thin sole.

## Bone Gardener: work clothes, not a skeleton costume

The bib uses short stays close to the cloth, one seed packet sits on the reinforced sleeve, and the robe carries an embroidered sprout. Waxed spats and shaped leather boots sit close around the ankle. The trouser and robe layers follow the underlying joints instead of hanging from overlapping rigid patches.

## Moon Cantor: velvet recital clothes

A thread crescent is sewn into the front facing, not a metal coin stuck on the chest. One shoulder carries a small silver mount while the other keeps a folded cloth accent. The robe's separate tails are shaped to different lengths, so the stride separates them without a bulky skirt silhouette. Fitted wrists and velvet footwear repeat the fabric rather than increasing the size of the accessories.

## Ember Smith: fitted leather apron and forge clothes

Keep the apron sized to the actual body. A pocket, narrow harness, and three belt tabs interrupt the leather on the jacket and duster. A separate heat guard attaches at one shoulder, so a broad rigid collar doesn't obscure the jaw. Thin knee reinforcements, fitted gloves and a curved toe cap leave the hinge joints free.

## Glass Oracle: pleats and a small prism

Pleats in the coat and leggings are cut against the measured garment rather than added as thick cylinders. Three glass insets take less room than the old yoke, and the main stone is backed by a sewn clasp. A restrained scarf and fitted silk tread keep the outfit recognizable from the rear and in motion.

## Salt Marshal: a waxed watch coat

A double-breasted chest and low lined collar replace the large outer shell. Rank stripes sit flat on cloth epaulettes, and the waxed field coat carries stitched welt pockets and tails that can clear a long stride. The trousers and deck boots use close workwear silhouettes rather than armor shapes.

## Thornrunner: light trail clothes, separate from Greenbriar

The field ranger wears a diagonally cut trail jacket with a hood folded down against the measured back. One flexible leaf reinforces the lead shoulder and the off arm stays soft. Shorter, split coat panels and close trail gaiters avoid doubling the silhouette at the hips and ankles.

## Reef Weaver: shell inset over real workwear

The torso and trousers carry small areas of shell inlay on a fitted cloth surface rather than shell all the way around. The robe keeps the wave language in embroidery and curved seams; it has the same restrained shoulders, independent leg movement, and one thin protective toe piece.

## Mire Stalker: low reed cover and layered marsh wear

Short reed tips attach to one fitted pad, while the other sleeve stays soft. The jacket has an overlapping rain flap and a close waist; the wader coat keeps its separate panels fastened at the hips. A quilted thigh and fitted low boots protect the legs without stacked bulk at the knees and ankles.

## Bell Keeper: small working bells, not armor

The field jacket and coat now use a close linen body, stitched badge and a real metal loop at the waist. The working bell swings from that loop; a second smaller one hangs from the lead sleeve. Fewer fittings leave a visible collar and keep the everyday look separate from Carillon's ceremonial velvet.

## Frost Shepherd field: narrow fleece at weather edges

Field wool and waxed canvas take their shape from the torso instead of fur volume. The collar rolls back with a narrow fleece edge, and the coat carries quilted panels and sewn belt-depth pockets. A restrained fleece lip at the boot and wrist keeps warmth legible without a ring of bulky fur around the joints.

## Sun Exile field: breathable desert wraps

A diagonal cloth construction, small bronze scales and a sewn sun mark distinguish the field set from Eclipsed Sun. The calf wrap follows a shaped gaiter instead of stacking bands around a wide cylinder. Coat tails move from the waist while the shoulder, elbow and ankle retain usable clearance.

## Ironward field: close forged plates over a fitted undercoat

The breastplate uses one central keel, reduced shoulder guards, and two short waist lames. The guardcoat is a separate waxed garment rather than a bulbous second cuirass. Fitted thigh plates and ankle pieces leave the movement zones separate, with visible edge bindings and small rivets instead of heavy bands.

Ironward field steel can use a separate forged surface with broad, restrained reflections, subtle drawing marks and patina. The undercoat carries a fine projected ring weave that fades at game distance. Other steel uses the original material, so this change does not recolor earlier armor sets.

Ironward guardcoat: the rear shoulder yoke and center-back box pleat are separate cut pieces terminating at the belt keeper, so the collar, shoulders, and hanging coat panels read as one garment from behind.

Salt Marshal: the watch coat and jacket now use individual roll-cut lapels, stitched button slots under the brass fastenings, and a belt buckle with a visible tongue rather than plain bands and floating dots.

The structured Ironward and Salt Marshal fronts now draft their center from a chord between the chest contact points on Mira/Sera rather than tracing every small contour. The limited bridge adds ease only in the chest hollow; the sides, back, neck, waist, and Orin/Bram patterns keep their existing sizing.

The Ironward guardcoat now closes across a straight diagonal. The inside is a narrow leather backing, with the buttons mounted on the rolled, stitched edge of the outer cloth instead of floating over an exposed chest-to-belt mail stripe.

Sun Exile now uses asymmetric pinned linen panels: a short caught fold on one hip and a longer dyed linen panel with a woven border over the opposite leg. The panels hang independently against their gait envelopes.

Sun Exile shoulders now sit closer to the sleeve: a thin tilted cloth wrap on one side, small fastened overlapping lamellae on the reinforced side rather than two raised blocks.

Observatory Masterwork: the structural purple cloth has velvet pile, while the inset and embroidery grounds use nonmetallic silk with restrained directional luster; engraved fittings remain metal.

Observatory closures have slender folded lapels and an instrument-sized astrolabe clasp, with incised graduations and a crossed pointer on a leather backing. This is the set’s focal ornament instead of two oversized gemstones.

Observatory shoulder pieces use a close crescent of silk over a velvet facing, cut to taper toward the outer arm. They no longer need a raised gemstone or a thick rolled edge to read as separate equipment.

Tide Masterwork: waxed canvas and linen are distinct, both garments use the chest bridge where needed, the coat collar rolls and leaves the throat open, and sloped stitched pocket bags sit close to their moving cloth.

Tide shoulder cloth tapers to the sleeve and carries one stitched leather keeper. Removing the thick raised shoulder caps keeps a work coat silhouette rather than plate armor.

Tide’s off-center storm flap gives the rolled collar a functional closure and avoids two broad floating lapels.

Cinder Witch uses garnet velvet pile over matte wool and forged fittings. The thin, tapered mantle uses asymmetrical rows of stitched feathers over the sleeve in place of high rigid shoulder blocks.

Cinder Witch: a low roll collar joins the close facings, a waist sash gathers the asymmetric skirt pieces, and finer embroidery replaces the bright straight marks. The cuff’s metal channel lies closer to the forearm.

Mirror Duelist: shaped forged and glass-blue inlays sit on the sleeve rather than in hard stacked caps. The knee seam follows the tailored shin envelope so its protection moves with the cloth, not like a floating plate.

Greenbriar’s hood lies folded over the upper back instead of projecting as a cylinder at the neck. The slim front overlap holds four sewn fastenings, and the leaf caps taper down into the shoulders.

Ember Smith now wears a drafted apron bib that tapers to a loaded strap at the shoulders. The chest pocket has a separate shallow flap and the copper buckle passes through the strap; the waist coat panels have pressed folds and shorter fronts for easier walking.

Ember’s leading heat shield is thinner and more articulated: small overlapping lames riveted to a quilted sleeve on one side. The other shoulder is unarmored.

Glass Oracle separates indigo linen from the diagonal silk facing and pleated hem. The body-fitted facing supports the small glass clasp and the crease directions fan from its shoulder rather than covering the wearer in another shell.

The Oracle scarf lies closer to the shoulder and its glass is a single framed prism, with fabric-backed cuffs instead of thick inserts.

Hollow Monk uses a contrasting madder-dyed cloth girdle with overlapping wraps and two sewn ribbon ends instead of a small rigid knot. Loose hemp gores take a pleat over the stride and keep the wraps separate from the undertrousers.

Hollow Monk’s scarf rests near the shoulder rather than crossing the whole chest; a sewn-turned edge adds only the clearance needed at the front.

Moon Cantor: restrained silk over deep velvet, a crescent waist fastening and long fan pleats with a darker woven band. The two hanging panels remain separately fitted to their walking envelopes.

Moon Cantor’s shoulder now carries the small crescent inlay on fabric and a shallow folded edge opposite it, rather than a silver slab paired with a cloth block.

Mire Stalker closes with three cloth loops and carved toggles on an offset rain fly. Hip pockets are sewn onto the moving oilskin panels, with longer folds carried independently along the gait.

Ivory Arbiter: matte carved bone replaces the pearl-like coating. A small recessed shield motif follows the narrower, shaped front plate and the close shoulders preserve arm reach.

Mire’s shoulder screen uses over-under reed strips and a bound edge fitted around a single sleeve, replacing projecting blades.

Reef Weaver uses thinner overlapping shell scales seated against the fitted garment, with muted iridescence. The robe contrasts the base canvas with a pleated wet-silk edge and scalloped, independently moving hems.

Bell Keeper has deliberately aged cast bronze rather than polished steel. A sewn leather keeper anchors the swinging sleeve bell on a smaller shoulder facing, and folded wool coat tails move independently.

Reef Weaver now wears a single shallow ribbed shell on one shoulder, and rolled cloth on the other. The sleeve is still free rather than buried under stacked shell armor.

Ink Cartographer: the notebook pocket is sewn into the moving survey coat instead of mounted on a static hip. The knee patches follow the actual shin envelope and the coat tails have a shallow break above the hem.

Storm Lancer: aged forged plates follow a smaller riding shoulder, and a stitched back yoke and vent continue into separate windcoat tails; the rear hem stays longer without restricting steps.

Ink Cartographer’s map strap has a sewn keeper on a smaller shaped shoulder facing, rather than a rigid rectangular cap.

Whitepass: a separate heathered wool finish gives dense nap on the fitted jacket, with a shallower waxed storm flap and a properly sewn free edge.

Whitepass coat closures are modeled as sewn loops on the actual flap with short toggles and attachment points, avoiding tall floating fasteners.

Whitepass shoulder reinforcement tapers to the sleeve and carries a smaller sewn anchor. The climber’s cloth remains flexible around the arm.

Eclipsed Sun: smaller shoulder lames fit individual upper-arm rings, with matte carved bone above cast bronze on the leading side; the travel robe wraps into shallow stitched edges instead of a raised flap.

Carillon Masterwork: cast bronze plates sit on the cloth sleeve profile, with a lower dome, smaller fitted clasp and softer velvet fold on the other side.

Carillon’s coat now has a stitched back dart and a velvet hem with a narrow silk border. The silk is confined to the falling front fold and moves with the parent panel, keeping the ceremonial hem clear of the knees during walking.

Greenbriar’s scout coat now mixes waxed green cloth and suede, with narrow belt-style fasteners and tucked angled access pockets sewn into asymmetric moving panels.

Bastion forearm guards and greaves follow measured wrist and shin rings of each body. Forged metal and restrained bronze piping replace the broad reflective surfaces; actual fit is preserved through the stance.

Bastion’s chest shell and shoulder lames trim clearance where movement allows. A taller leading shoulder and lighter opposing shoulder maintain the silhouette without inflated sleeve width.

Bastion thigh plates sit closer to the cloth and overlap through narrow riveted leather hinges, not thick wing-like side guards.

Whitepass boots use measured calf and ankle rings, with room at the mouth for tucked trousers, a low shaped welt, separate stitched heel and toe reinforcements, and crossed laces anchored in the sewn tongue assembly.

Tide Physician Masterwork: the work apron draws into a narrow sewn waist belt, with shallow tension folds and a split tool pocket. The gown uses an offset stitched fastening and thinner moving sailcloth panels instead of stiff stripes.

Observatory Masterwork: constellations sit close to the silk as gold-thread backstitch and batched satin stitch, not raised studs and metal wires. The neckline and hem use thinner seams, and the knee reinforcement follows each shin instead of projecting as a rigid cup.

Salt Marshal: the coat has a wool-lined upper-back storm yoke, a stitched back panel and a short riveted waist adjuster. The lapels and sleeve ranks sit flatter, and the moving tails finish in a narrow turned hem.

Observatory jacket and gown now use continuous velvet sleeves blended at the moving elbow, with the decorative shoulder following the fitted sleeve crown and wrist ownership handed to a full gauntlet only when equipped.

Cinder Witch: the velvet bodice meets in a sewn center overlap with anchored loops and low-profile toggles. The darker wool base stays distinct from the velvet outer coat, whose moving panels draw closer at mid-length and release at the hem.

Mirror Duelist: the tailored wool coat has a low folded front with leather-backed fasteners. Side gores release into vents near the stride, with a narrow turned hem replacing raised borders.

Eclipsed Sun boots: the diagonal fabric gaiter uses measured calf rings and seam clearance, with a sculpted ankle overlap and lower sewn welt. The toe cap covers the foot without leaving an empty throat beneath the wrap.
The darker hide toe cap is softer than the hardware, and the knee and thigh reinforcement follow the trouser rings rather than floating over the stance.

Greenbriar's carried hood has two suede panels, a separate wool lining, and a turned leather mouth. Its central back seam and stitched front tabs anchor trimmed folds instead of relying on a padded collar.
The scout jacket and coat now carry continuous sleeves, with the leaf reinforcement attached radially to its moving fabric rather than hovering above the arm.

Reef Weaver's pearl insets now lie closer to the silk facing. The torso panel turns into stitched side darts, the waist clasp sits flatter, and the robe has shallower moving scallops and a thinner shoulder fin.

Ivory Arbiter: smaller bone plates use a sewn oxblood shoulder harness and overlapping waist lames. The centers fasten on leather-backed links; knee and shoulder reinforcements use less clearance against the moving cloth.

Reef Weaver and Ivory Arbiter keep the chest surface under their low necklines. The avatar no longer culls the triangles that should remain visible inside those openings, so the cut edge needs no extra collar overlay.

Storm Lancer's raincoat and riding jacket now use an elbow-blended waxed sleeve. The weather flap and hard riding shoulder sit flatter; the rear rain yoke is stitched into its back panel.
The same chest ownership rule is used for the low Storm Lancer throat, leaving the skin continuous at the opening.

Carillon's ceremonial boot combines a low-sided velvet gaiter, offset buttoned overlap, shaped leather vamp and turned heel, and a sewn welt at the unchanged ground contact.
Rear ankle ease is localized to the heel break so the upper folds over the shorter heel counter rather than intersecting it.

Ink Cartographer's chart case is narrower, with two leather saddle stays and sewn bands. The carrier follows the torso and the reinforced shoulder follows the continuous sleeve crown.

Ember Smith's work bib is drawn under a slimmer harness. The strap load continues across a stitched rear saddle to a waist adjustment, instead of stopping at the front buckle.
The forge jacket uses the low-neck triangle ownership rule; the rear adjustment tab is stitched close to the body.

Moon Cantor's satin and velvet panels are gathered at the waist and open into pleats at the turned hem. Continuous velvet sleeves replace the base arm surface, with the lunar shoulder mount seated on the tailored crown.

Hollow Monk's sash uses two soft bights and hanging linen tails, a thinner overlapping wrap, and a closer bias scarf that follows the shoulder.

Glass Oracle's smaller glass clasp is set into a sewn cloth mount. Indigo sleeves bend continuously, and the satin scarf and shoulder fitting follow the actual silhouette.

Bell Keeper Field: the working bell hangs from a sewn belt cradle with a shared suspension point, rather than from bare cloth; the lower-profile placket and turned coat hems use distinct layered materials.

Mire Stalker's wader coat now has continuous waterproof sleeves and toggles threaded into sewn eyes on the overlap. The reed shoulder follows the fitted sleeve, and cuffs allow for selected heavier sleeves.

Tide Physician's deck boots have a closed ankle overlap and low stitched welt, with buttoned oilskin gaiters fitted to calf rings and clear of the moving trousers.

Bone Gardener's work bib now has lower inset stays and a divided seed pouch with a folded lip. The split robe panels move from the thigh, with a shallow front taper and turned hem.

Short-sleeve hems now cut the animated arm triangles where they cross the fabric boundary, sharing edge points between skin and cloth. The cuff follows the upper arm without the old sawtooth edge or a separate floating tube.

Sun Exile Field uses a diagonal wrap that returns across the back to the waist. A narrow folded dart and stitches keep the far side connected; the smaller armor tiles sit closer to the front cloth.
The short cuff now follows the fitted arm axis; the sleeve crown owns the near-shoulder blend without extending the cloth into the throat.

Salt Marshal's deck boots have a supple two-piece leather upper, fitted low canvas gaiter, and a side buckle held by a sewn strap. The welt retains the original standing contact and the shorter heel counter leaves room at the moving ankle.
Salt Marshal trousers taper only below the gaiter mouth when worn with their deck boot; they retain their straight cut with unrelated boots.

The Salt Marshal deck gaiter now accepts continuous sewn trousers from other kits. The fit eases inward below the mouth, preserving the unshod pattern and upper leg. This is a boot-specific fit profile, not a blanket scale on all trousers.

Star Archivist Field has a closer capelet with relief at the armholes and a longer drop at center back. The small asymmetrical shoulder guard has a sewn lower edge and its cut follows the upper arm. The open neckline preserves the underlying skin, and the native trousers no longer place a second waistband through the jacket.

Frost Shepherd Field uses a waxed rain yoke sewn into the back, a thinner leather waist strap, and fur restricted to the folded collar and trim. Asymmetric shoulder facings were recut so the wool sleeve carries the movement instead of a bulky pad.
The underarm gusset uses the existing moving shoulder surface, continuing the sleeve material through the armpit without inflating the arm.

Tide Physician Field's medicine kit rides in a compact waxed-leather cradle sewn to the belt. Two elastic keepers sit over the vials and return to the cradle, replacing the previous floating pair.

Frost Shepherd Field's front liner is cut into six diagonal quilt channels. Each channel rises between its sewn edges and falls toward the binding, with subdued waxed and wool faces that break up the flat torso at gameplay distance.

Cinder Witch's moving tails carry stitched satin facings over velvet in front and wool intakes behind. The facing follows the turn of the panel, and narrow turned bindings replace bright floating trim.

Ink Cartographer's chart tube is cut as waxed canvas with a leather cap and visible wound paper. Both leather straps wrap the tube and have ends cut to meet the fitted back carrier.

Mirror Duelist's leading shoulder uses a narrow fitted metal bevel and a sewn leather edge; the opposite shoulder uses folded woven cloth. Back darts and a continuous underarm panel complete the tailored jacket without larger shoulders.
The native trousers use a shorter waist guard under the fitted dueling jacket. The guard remains taller when the trousers are worn with a different top.

Hollow Monk's wrist cloth is made from five overlapping turns with separate selvedges. The tail tucks under the last turn instead of using a rigid band and ornament.

Thornrunner Field's folded hood drops low at center back and turns over near the neck to show a dry wool lining. The bias fold and stitched turned edge are visible without a large shell floating behind the shoulders.

Reef Weaver's robe has a bias-cut wet silk front that fans up from the waist and shows a lighter turned selvage. The short shell-scale jacket is unchanged.

Storm Lancer's riding jacket now has three staggered metal lames sewn to a low carrier, replacing detached crescent shapes. The raincoat yoke uses waxed cloth with a sewn, shaped seam.

Ivory Arbiter's court stole now falls from a smaller clasp into wider gathered silk with two repeated woven-rank motifs. Its darker folded selvage follows the cloth down into the waist binding.

Moon Cantor's silk sleeve uses a closer shoulder and upper-arm cut without changing the elbow ease or wrist join. Its shoulder mounting follows the same fitted cut.
The sleeve crown falls away over the outer deltoid rather than starting in a horizontal cylinder.

Bell Keeper Field's coat tails carry bias-cut facings and turned leather binding. The rear hangs closer to the waist and opens progressively below the hip during a step; the front remains free to move with the leg.

Bell Keeper's hem now follows a weighted stride rather than the leg alone. The sewn waist has no added motion; the bottom trails with each step and gets modest lift, while the existing trouser envelope still supplies clearance.

Reef Weaver's light silk robe now uses a separate stride profile: the loose outer edge sways and twists below the fitted hip while the waist and other garments stay fixed.

Star Archivist’s capelet is sewn at the neck and trails the torso below that seam. The chart pattern, stitched sides, and binding move with the same cloth rather than floating apart.

Thornrunner’s folded hood settles lower down the back with a damped, delayed stride, while its turned collar and facing remain pinned at the neck seam. It uses a heavier motion profile than the Star Archivist capelet.

Hollow Monk's two linen sash tails now move independently from the fixed knot. Their sewn borders follow the cloth, and the tails bend outward rather than sweeping through the trousers.

Mirror Duelist's split coat vent opens alternately behind each leg below the hip. The front does not fan outward. The bias-cut interior edges keep their turned bindings as they pivot.

Storm Lancer’s riding plates settle separately around their sewn top mounts. The lower lips shift slightly with the stride while the fitted coat and carrier stay in place.

Tide Physician Masterwork's deck leather now flexes at the ball of the foot during a step. The toe cover and its seam share the bend; the sole and sewn welt remain rigid.
The deck gaiter also gets its own close ankle clearance for tucked trousers; other boot profiles are unchanged.

Bone Gardener's loaded seed pouch gives at its center with each step. The rim and sewn perimeter stay on the apron; the center divider deforms with the pouch face.

Frost Shepherd’s knee patches now sit on the animated trouser triangles instead of a separate rigid shin shell. Their leather center and narrow turned border flex across the same two-joint seam as the wool.

Ivory Arbiter's court silk is fixed at the clasp and waist, with a restrained ripple only through its middle. The turned edge and embroidered rank marks deform with the cloth.

Ember Smith's forge duster has a long split leather apron over shorter wool backs, with one long working side, stitched repairs and a heavier turned edge instead of four equal coat flaps.

Salt Marshal’s deck coat is cut short over the front thighs and retains a shaped split storm back. Its waxed inner facing and dark turned edge move with the vent; wool lapels contrast with the weatherproof body without widening the shoulders.

Eclipsed Sun’s wayfinder robe is cut asymmetrically for a long stride. Its shorter forward overlap and shaded silk fold replace the level skirt; the turned indigo edge still follows the moving linen.
