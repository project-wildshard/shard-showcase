import {buildHarborNetRacks,harborNetRacksNear} from './frostglass-harbor-net-racks.mjs';
import {buildHarborWindCloth,harborWindClothNear} from './frostglass-harbor-wind-cloth.mjs';
import {buildHarborLoading,harborLoadingNear,harborLoadingClear} from './frostglass-lower-harbor-loading.mjs';
import {buildRidgeCascade,ridgeCascadeNear} from './frostglass-ridge-cascade.mjs';
import {buildHarborSeawalls,harborSeawallsNear} from './frostglass-harbor-seawalls.mjs';
import {buildLowerHarborGallery,lowerHarborGalleryNear,lowerHarborGalleryClear} from './frostglass-lower-harbor-gallery.mjs';
import {buildLowerHarborBlock,lowerHarborNear,lowerHarborClear,lowerHarborEntry} from './frostglass-lower-harbor-block.mjs';
import {buildHinterlandCedars,hinterlandCedarsNear} from './frostglass-hinterland-cedars.mjs';
import {needleClimbNear,buildNeedleClimb,needleClimbEntry,needleClimbProgress,needleBelvedereClear,needleClimbWorld} from './frostglass-needle-climb.mjs';
import {needleLandingNear,needleLandingClear,buildNeedleLanding} from './frostglass-needle-landing.mjs';
import {makeFrostSoundings,makeFrostHarborSoundings} from './frostglass-bathymetry.mjs';
import {clifftopScrubNear,buildClifftopScrub} from './frostglass-clifftop-scrub.mjs';
import {FROST_MARINE_LAYER_GLSL} from './frostglass-marine-layer.mjs';
import {buildChartCourt,chartCourtNear,chartCourtClear,chartCourtDistance} from './frostglass-chart-quay-court.mjs';
import {buildQuinceCourts,quinceCourtsNear,quinceCourtsClear} from './frostglass-quince-courts.mjs';
import {buildChartRelay,chartRelayNear,chartRelayClear} from './frostglass-chart-relay.mjs';
import {buildSailmakersStreet,sailmakersStreetNear} from './frostglass-sailmakers-street.mjs';
import {harborDaylight} from './frostglass-harbor-stone.mjs';
import {buildSailmakersRow,sailmakersNear,sailmakersClear} from './frostglass-sailmakers-row.mjs';
import {buildColdwaterOverlook,coldwaterOverlookNear,coldwaterOverlookClear} from './frostglass-coldwater-overlook.mjs';
import {buildColdwaterHillside,hillsideNear,hillsideClear} from './frostglass-coldwater-hillside.mjs';
import {buildThresholdSetts,thresholdSettsNear} from './frostglass-threshold-setts.mjs';
import {buildColdwaterThreshold,coldwaterThresholdNear,coldwaterThresholdClear} from './frostglass-coldwater-threshold.mjs';
import {buildColdwaterShingle,coldwaterShingleNear} from './frostglass-coldwater-shingle.mjs';
import {buildColdwaterCedars,cedarBankNear} from './frostglass-coldwater-cedars.mjs';
import {buildFrostglassLanternArch,lanternArchNear} from './frostglass-lantern-arch.mjs';
import {tidalMarketFloor,tidalMarketNear,tidalMarketClear,buildTidalMarket} from './frostglass-tidal-market.mjs';
import {frostglassMirrorAt,frostglassWaterLight} from './frostglass-water-light.mjs';
import {buildColdwaterLockhouse,lockhouseNear} from './frostglass-lockhouse.mjs';
import {buildColdwaterHeadlands,coldwaterHeadlandsClear,coldwaterHeadlandsNear} from './frostglass-coldwater-headlands.mjs';
import {buildFrostglassSkiff,FROST_SKIFF_WATER_MASK_GLSL} from './frostglass-inlet-skiff.mjs';
import {FROST_SKIFF_CROSSING,frostSkiffDocks,frostSkiffEntry,frostSkiffNear,frostSkiffCanBoard,frostSkiffMoor,frostSkiffHull,frostSkiffPassage} from './frostglass-inlet-skiff-route.mjs';
import {buildFrostQuays} from './frostglass-twin-quays.mjs';
import {FROSTGLASS_MARK,frostglassZone,frostglassWalkEntry,coldwaterEntry,frostQuayEntry,frostQuaySeat,frostglassSeat,frostglassLocal,coldwaterStep,COLDWATER_METRES,frostQuayNear,frostQuayFloor,frostQuayClear} from './frostglass-inlet-field.mjs';
import {coatFrostglass} from './frostglass-inlet-material.mjs';
import {buildBlueFaultspan} from './thunderglass-blue-span.mjs';
import {buildThunderPines,thunderPineBand} from './thunderglass-wind-pines.mjs';
import {thunderglassZone,thunderWalkEntry,THUNDER_MARK,blueFaultEntry,blueFaultSeat,blueSpanEntry,blueSpanFloor,blueSpanClear,blueSpanNear,windcrestEntry,THUNDER_LOOKOUT_MARK} from './thunderglass-basin-field.mjs';
import {coatThunderglass} from './thunderglass-basin-material.mjs';
import {buildChalkWayhouse,chalkWayhouseNear,chalkWayhouseFloor,chalkWayhouseClear,chalkWayhouseEntry} from './emberbraid-chalk-wayhouse.mjs';
import {buildGypsumScrub,gypsumScrubBand} from './emberbraid-gypsum-scrub.mjs';
import {gypsumRouteSeat,gypsumSouth,gypsumCrownsReviewEntry} from './emberbraid-fan-field.mjs';
import {buildChalkWindow,chalkWindowNear,chalkWindowReviewEntry} from './emberbraid-chalk-window.mjs';
import {emberHoistNear,buildEmberHoist} from './emberbraid-quarry-hoist.mjs';
import {emberTalusNear,buildEmberTalus} from './emberbraid-quarry-talus.mjs';
import {makeQuarryExpedition,EMBER_QUARRY_TRAVERSED} from './emberbraid-quarry-expedition.mjs';
import {buildEmberRustspan} from './emberbraid-rustspan.mjs';
import {rustEntry,rustNear,rustFloor,rustClear} from './emberbraid-rustspan-field.mjs';
import {buildEmberSluiceGauge} from './emberbraid-sluice-gauge.mjs';
import {gaugeApproachEntry,gaugeNear,gaugeCanRead,gaugeClear,EMBER_GAUGE_RECORDED} from './emberbraid-gauge-field.mjs';
import {emberBankLifeNear,buildEmberBraidBankLife,setEmberBankWind} from './emberbraid-banklife.mjs';
import {coatEmberFan,emberFanWater} from './emberbraid-fan-material.mjs';
import {EMBER_CHALK_MARK,emberBraidZone,emberRimEntry,emberDescentEntry,emberSaffronEntry,emberTowEntry,emberWillowVistaEntry,emberQuarryScoutEntry,emberQuarryFlightEntry} from './emberbraid-fan-field.mjs';
import {staveTwilight} from './nacre-stavehaven-light-field.mjs';
import {staveFisheryNear,buildStaveFishery} from './nacre-stavehaven-fishery.mjs';
import {staveStrataNear,buildStaveStrata} from './nacre-stavehaven-strata.mjs';
import {stavehavenEntry} from './nacre-sound-field.mjs';
import {ridgeRestEntry,ridgeRestNear,ridgeRestFloor,ridgeRestClear,ridgeRestOn} from './morrowpine-ridge-rest-field.mjs';
import {buildRidgeRest} from './morrowpine-ridge-rest.mjs';
import {buildNacreOuterHarp,nacreHarpEntry,nacreHarpNear} from './nacre-outer-harp.mjs';
import {makeWatershedJourney} from './morrowpine-watershed-journey.mjs';
import {buildNacreRoadTravellers,nacreTravellersNear} from './nacre-road-travellers.mjs';
import {nacreFairwayNear} from './nacre-fairway-field.mjs';
import {buildNacreFairwayBuoys} from './nacre-fairway-buoys.mjs';
import {nacreSkiffDocks,nacreSkiffEntry,nacreSkiffNear,nacreSkiffCanBoard,nacreSkiffMoor,nacreSkiffHull,nacreCoastPassage,NACRE_HARP_STRAIT,NACRE_STAVE_LANDING} from './nacre-coast-skiff-route.mjs';
import {landingJettyFor,landingJettyEntry,nacreJettyFloor,nacreJettyClear} from './nacre-landing-jetty-field.mjs';
import {buildNacreLandingJetty} from './nacre-landing-jetty.mjs';
import {nacreSaltMarketNear,nacreSaltMarketEntry,nacreMarketAllows,nacreMarketCanRead} from './nacre-salt-market-field.mjs';
import {buildNacreSaltMarket} from './nacre-salt-market.mjs';
import {tarnSurveyorEntry,tarnSurveyorNear,tarnSurveyorCanRecord,tarnSurveyorAllows} from './morrowpine-surveyor-field.mjs';
import {buildTarnSurveyor} from './morrowpine-surveyor.mjs';
import {buildMorrowTrailRocks,morrowTrailRockNear} from './morrowpine-trail-boulders.mjs';
import {headwaterTrailEntry} from './morrowpine-headwater-trail-field.mjs';
import {buildHeadwaterTrail,headwaterTrailNear} from './morrowpine-headwater-trail.mjs';
import {morrowTarnEntry,morrowTarnWaterAt} from './morrowpine-headwater-field.mjs';
import {buildMorrowTarn,morrowTarnNear} from './morrowpine-headwater.mjs';
import {fallbankEntry} from './morrowpine-fallbank-field.mjs';
import {buildFallbank,fallbankNear} from './morrowpine-fallbank.mjs';
import {buildMorrowMist,morrowMistNear} from './morrowpine-river-mist.mjs';
import {morrowFallsEntry} from './morrowpine-cascade-field.mjs';
import {buildFeatherFalls,morrowFallsNear} from './morrowpine-feather-falls.mjs';
import {morrowFernFloor} from './morrowpine-fern-floor.mjs';
import {morrowSpanEntry,morrowSpanLocal} from './morrowpine-ropebridge-field.mjs';
import {buildMorrowBridge,morrowBridgeNear,morrowBridgeFloor,morrowBridgeClear} from './morrowpine-ropebridge.mjs';
import {growMorrowCanopy,setMorrowCanopyWind} from './morrowpine-canopy.mjs';
import {morrowZone,morrowEntry} from './morrowpine-basin-field.mjs';
import {coatMorrowpine,morrowWaterColours,longwaterMirrorAt} from './morrowpine-material.mjs';
import {buildNacreGannets,nacreGannetNear,nacreGannetEntry} from './nacre-gannets.mjs';
import {growNacreShingle} from './nacre-shingle-banks.mjs';
import {nacreLanternEntry,nacreLanternNear,nacreLanternCanUse,nacreLanternAllows} from './nacre-lantern-field.mjs';
import {buildNacreLantern} from './nacre-pearl-lantern.mjs';
import {veilClimbEntry,veilClimbClosest,veilClimbUpperEntry} from './veilbreak-climb-field.mjs';
import {buildVeilClimb,veilClimbNear} from './veilbreak-climb-route.mjs';
import {grottoEntry,grottoNear,grottoPassable,grottoLocal} from './nacre-grotto-field.mjs';
import {buildPearlGrotto} from './nacre-pearl-grotto.mjs';
import {nacreZone,nacreEntry,nacreBarEntry,nacreBarLocal} from './nacre-sound-field.mjs';
import {coatNacreRock,nacreWaterColours} from './nacre-sound-material.mjs';
import {veilGroundCell,veinScreeChunk} from './veilbreak-scree.mjs';
import {buildVeilArch,veilArchNear,veilArchClear,openRainWindow} from './veilbreak-hole-in-the-wall.mjs';
import {veilEntry,veilZone} from './veilbreak-field.mjs';
import {coatVeilbreak} from './veilbreak-strata.mjs';
import {buildOpalReeds,opalReedsNear} from './opal-reedbeds.mjs';
import {buildOpalPunt} from './opal-punt.mjs';
import {OPAL_PUNT,OPAL_PUNT_WALK,opalPuntEntry,opalPuntNear,opalPuntCanBoard,opalPuntCanMoor,opalPuntStep} from './opal-punt-route.mjs';
import {opalRimHead} from './opal-west-rim-field.mjs';
import {buildOpalIbises,opalIbisesNear,opalIbisesEntry} from './opal-ibises.mjs';
import {buildOpalPier,opalPierNear,opalPierClear,opalPierFloor} from './opal-reed-pier.mjs';
import {opalPierEntry,opalPierLocal} from './opal-reed-pier-field.mjs';
import {buildOpalCypress,opalCypressNear,opalCypressClear} from './opal-cypress.mjs';
import {opalGaugeEntry,opalGauges as opalGaugeSites} from './opal-gauge-field.mjs';
import {buildOpalGauges,opalGaugesNear,opalGaugeAt,opalGaugeClear} from './opal-gauges.mjs';
import {buildOpalSpillways,opalSpillwaysNear} from './opal-spillways.mjs';
import {buildOpalRimPath,opalRimNear,opalRimEntry,opalRimSideDistance} from './opal-west-rim.mjs';
import {buildOpalSinterVerges,opalSinterNear} from './opal-sinter-verges.mjs';
import {coatOpalTravertine,opalSurfaceRevision} from './opal-travertine.mjs';
import {opalZone,opalArrival,opalSwimEntry,opalWaterAt,opalVistaEntry,opalSpillEntry,opalNorthOverlook} from './opal-terraces.mjs';
import {buildOpalLakes,opalLakesNear} from './opal-lakes.mjs';
import {buildKestrelRoad,kestrelRoadNear} from './kestrel-road.mjs';
import {kestrelRoadEntry,kestrelRoadStanding} from './kestrel-road-field.mjs';
import {buildKestrelTalus,kestrelTalusNear} from './kestrel-talus.mjs';
import {buildKestrelWaystone,kestrelWaystoneNear,kestrelWaystoneEntry,canTraceKestrelWaystone,clearKestrelWaystone} from './kestrel-waystone.mjs';
import {buildKestrelJunipers,kestrelJuniperClear,kestrelJuniperNear} from './kestrel-juniper.mjs';
import {buildKestrelRunnel,kestrelRunnelNear} from './kestrel-runnel.mjs';
import {coatKestrelStrata} from './kestrel-strata.mjs';
import {isKestrelGates,kestrelArrival,kestrelRimSeat,kestrelLightStrength} from './kestrel-gates.mjs';
import {buildCloudFallstone,cloudFallstoneNear} from './cloudroot-fallstone.mjs';
import {coatCloudrootGround,cloudrootGroundRevision} from './cloudroot-ground-look.mjs';
import {buildCloudFallsWay,cloudFallsWayNear,cloudFallsWaySeat} from './cloudroot-falls-way.mjs';
import {buildCloudSedgeMeadows,cloudSedgeNear} from './cloudroot-sedge-meadows.mjs';
import {planStreamSwaps} from './frontier-stream-swap.mjs';
import {buildCloudPostRoad,cloudPostRoadNear,cloudPostRoadSeat} from './cloudroot-post-road.mjs';
import {buildCloudMill,cloudMillCanOperate,cloudMillEntry,cloudMillNear} from './cloudroot-mill.mjs';
import {buildCloudFernBanks,cloudFernsNear} from './cloudroot-fern-banks.mjs';
import {buildCloudRootBridge,cloudBridgeFloor,cloudBridgeNear,cloudBridgeRiversideSeat,cloudBridgeReviewSeat} from './cloudroot-bridge.mjs';
import {buildCloudStonebrook,cloudBrookNear} from './cloudroot-stonebrook.mjs';
import {buildCloudCanopy,cloudCanopyNear,cloudCanopyWalkClear} from './cloudroot-canopy.mjs';
import {cloudBrookSeat,cloudFallSeat,cloudRootBrookSound,cloudRootReviewSeat,cloudRootShelter,cloudRootVista,isCloudRootVale} from './cloudroot-vale.mjs';
import {buildCrownSteamField,crownSteamReviewSeat,crownSteamVisible} from './arc-crown-steam-field.mjs';
import {buildCrownFescue,crownFescueNear} from './arc-crown-rim-fescue.mjs';
import {buildCrownFaultOrgan,crownFaultClear,crownOrganNear} from './arc-crown-fault-organ.mjs';
import {buildCrownRimTrail,crownTrailVisible} from './arc-crown-rim-trail-look.mjs';
import {crownLandmark,crownLocal,crownNorthLook,crownReviewSeat} from './arc-crown-cirque.mjs';
import {makeFrontierSoundscape} from './frontier-soundscape.mjs';
import {buildGlassReedBanks,glassReedBankNear,glassReedBankReviewSeat} from './glasscoil-reed-banks.mjs';
import {buildGlassShoreBeacons,glassShoreNear} from './glasscoil-shore-beacons.mjs';
import {buildVaultSill,sillReviewSeat,sillVisible,sillAllows,sillControlNear} from './arc-vault-sill.mjs';
import {buildSaddlePlants,saddlePlantsVisible} from './arc-saddle-shrubland.mjs';
import {coatArcBasalt} from './arc-basalt-livery.mjs';
import {buildAshwind,ashwindVisible,ashwindRouteSeat,ashwindRouteAllows} from './arc-ashwind-station.mjs';
import {makeWindGateTracker} from './arc-windgate-expedition.mjs';
import {buildWindGate,windGateVisible,windGateSeat,windGateClear} from './arc-windgate.mjs';
import {buildCinderway,cinderwayEntry,cinderwayVisible} from './arc-cinderway-mesh.mjs';
import {glassArcReviewSeat,glassArcAxis} from './glasscoil-volcanic-arc.mjs';
import {buildGlassCoilOrganCliffs} from './glasscoil-organ-cliffs.mjs';
import {makeGlassCoilTracker} from './glasscoil-expedition.mjs';
import {glassCoilSoundings,glassCoilWetStart,glassCoilWaterDecl,glassCoilWaterHook} from './glasscoil-water.mjs';
import {glassCoilReviewSeat,glassCoilLocal,GLASSCOIL} from './glasscoil-caldera.mjs';
import {coatGlasscoil} from './glasscoil-minerals.mjs';
import {fernTrailPoint} from './fernreach-high-route.mjs';
import {buildFernreachClimbGravel} from './fernreach-climb-gravel.mjs';
import {buildFernreachSedgeFringe} from './fernreach-sedge-fringe.mjs';
import {fernBridgeEntry,fernBridgeRoute,fernBridgeLocal,fernBridgeDeck,fernBridgeFloor,fernBridgeAllows,buildFernreachStonebridge} from './fernreach-stonebridge.mjs';
import {buildFernreachCedarBanks,fernCedarClear} from './fernreach-broadfan-cedars.mjs';
import {buildFernreachWhitewater} from './fernreach-whitewater.mjs';
import {FERNREACH,fernLocal,fernreachEntry,fernSeat,fernValleyCentre} from './fernreach-fall-line.mjs';
import {coatFernreachCliffs} from './fernreach-cliff-look.mjs';
import {saltglassArcadesAllow,buildEastSpitArcades} from './saltglass-east-arcades.mjs';
import {saltglassCutter,saltglassCutterClear,buildSaltglassAnchorageCutter} from './saltglass-anchorage-cutter.mjs';
import {saltglassPalmsClear,buildSaltglassDunePalms} from './saltglass-dune-palms.mjs';
import {saltglassSeat} from './saltglass-archipelago-field.mjs';
import {saltglassBeacon,saltglassBeaconClear,buildSaltglassEastBeacon} from './saltglass-east-beacon.mjs';
import {buildSaltglassMangroves} from './saltglass-mangrove-belt.mjs';
import {saltglassLandfall,saltglassTransit} from './saltglass-transit-ledger.mjs';
import {saltglassFerryEntry,saltglassDocks,saltglassBearings,saltglassFerryFloor,saltglassAtDock,saltglassMooring,saltglassHull,saltglassReady,buildSaltglassLanding,makeSaltglassFerry} from './saltglass-ferry-route.mjs';
import {SGP,saltglassTradePierEntry,buildSaltglassTradePier,saltglassPierFloor,saltglassPierAllows} from './saltglass-trade-pier.mjs';
import {saltglassEntry,SALTGLASS} from './saltglass-archipelago-field.mjs';
import {coatSaltglassSand,saltglassSoundings,saltglassWaterDecl,saltglassWaterHook} from './saltglass-archipelago-look.mjs';
import {crosswindCruiseStep} from './frontier-crosswind-cruise.mjs';
import {observatory,ivoryObservatoryClear,buildIvoryObservatory} from './ivory-rim-observatory.mjs';
import {ivoryGorgeRimPath,ivoryRimEntry,ivoryRimTracker} from './ivory-gorge-rim-path.mjs';
import {buildIvoryRimMarks} from './ivory-gorge-rim-marks.mjs';
import {coatIvoryGorge} from './ivory-gorge-look.mjs';
import {IVORY,ivoryGorgeEntry,ivoryGorgeSeat} from './ivory-gorge-field.mjs';
import {buildCinderKilnQuarter,cinderKilnsClear} from './cinder-kiln-quarter.mjs';
import {stillreedBankRoute,stillreedBankEntry} from './stillreed-bank-route.mjs';
import {makeStillreedBankRoute} from './stillreed-bank-route-look.mjs';
import {makeSkyrimeFirGrove} from './skyrime-snowline-firs.mjs';
import {canReachStillreedRelay,makeStillreedRelay} from './stillreed-relay.mjs';
import {makeStillreedCrossingTracker} from './frontier-far-expeditions.mjs';
import {getSkyrimeRefuge,refugeDeckFloor,refugeCanAdvance,refugeEntry,refugeLocal} from './skyrime-refuge-field.mjs';
import {buildSkyrimeRefuge} from './skyrime-refuge.mjs';
import {buildSkyrimeWindFlurries} from './skyrime-wind-flurries.mjs';
import {planSkyrimeMoraine,skyrimeTrailEntry} from './skyrime-moraine-trail.mjs';
import {makeSkyrimeTrail} from './skyrime-moraine-look.mjs';
import {buildSkyrimeSeracs} from './skyrime-seracs.mjs';
import {skyrimeSeat,skyrimeStrength} from './skyrime-glacial-trough.mjs';
import {coatSkyrimeTrough} from './skyrime-trough-look.mjs';
import {buildCinderFaultArch} from './cinder-fault-arch.mjs';
import {buildCinderVapour} from './cinder-basin-vapour.mjs';
import {findCinderRimTrail,cinderTrailEntry} from './cinder-basin-traverse.mjs';
import {buildCinderTrail} from './cinder-basin-traverse-look.mjs';
import {buildCinderPrisms} from './cinder-basin-prisms.mjs';
import {cinderBasinSeat} from './cinder-basin-field.mjs';
import {coatCinderBasin} from './cinder-basin-look.mjs';
import {signalDeckFloor,signalDeckAllows,stillreedSignalEntry,stillreedSignal} from './stillreed-signal-field.mjs';
import {buildStillreedSignalTower} from './stillreed-signal-tower.mjs';
import {buildStillreedWaterfowl} from './stillreed-waterfowl.mjs';
import {makeStillreedVegetation} from './stillreed-vegetation.mjs';
import {makeStillreedSoundings} from './stillreed-soundings.mjs';
import {stillreedWaterVariables,stillreedWaterColours} from './stillreed-water-look.mjs';
import {causeway,causewayLocal,causewayHeight,causewayEntry,causewayFloor,causewayAllows} from './stillreed-causeway-field.mjs';
import {buildStillreedCauseway,stillreedCausewayGlow} from './stillreed-causeway.mjs';
import {buildRussetSurveyCourt,nearRussetScope,russetCourtSite} from './russet-survey-court.mjs';
import {stillreedSeat,stillreedWater,stillreedLocal} from './stillreed-floodplain.mjs';
import {coatStillreedFloodplain} from './stillreed-floodplain-look.mjs';
import {solveRussetCliff,cliffPathSeat} from './russet-cliff-path.mjs';
import {coatCliffPath,placeCliffPath} from './russet-cliff-path-look.mjs';
import {buildExchangeBotany} from './frontier-exchange-botany.mjs';
import {makePackTrain} from './frontier-pack-train.mjs';
import {packReviewEntry} from './frontier-pack-route.mjs';
import {canFollowShadow,shadowSeat,russetLightStrength} from './frontier-shadow-centering.mjs';
import {russetEscarpmentSeat} from './russet-escarpment-entry.mjs';
import {coatRussetEscarpment} from './russet-escarpment-look.mjs';
import {marketRoad,roadReviewEntry} from './frontier-market-road.mjs';
import {coatMarketRoad,buildRoadMarkers} from './frontier-market-road-look.mjs';
import {buildMarketExchange} from './frontier-field-market.mjs';
import {fieldMarket,nearestMarket,marketEntry,marketLocal,marketAllows,marketGateV} from './frontier-market-field.mjs';
import {chooseSwimming,surfaceSwimStep,ochreSwimStart} from './frontier-surface-swim.mjs';
import {nearestMigration,migrationFixture,migrationPortrait} from './frontier-migration-field.mjs';
import {buildMigrationHerd} from './frontier-migration-look.mjs';
import {coatFrontierGlacialPowder} from './frontier-glacial-powder.mjs';
import {makeFrontierWaterMirror} from './frontier-water-mirror.mjs';
import {canopyRouteStart,canopyBlindVista,canopyFloor,canopyAllowed,nearCanopyBlind} from './reedwater-canopy-route.mjs';
import {buildCanopyWalk} from './reedwater-canopy-walk.mjs';
import {inCypressBasin} from './reedwater-cypress-field.mjs';
import {buildCypressBasin} from './reedwater-cypress-look.mjs';
import {aerialSurveyBudget,drawnTileBudget} from './frontier-air-travel-budget.mjs';
import {coatSiltworksFloor} from './ochre-siltworks-floor.mjs';
import {siltworks,siltWalkIn,siltCourtSeat,siltWaterSeat,atSiltworks,nearSiltTurn,siltworksClear} from './ochre-siltworks-field.mjs';
import {buildOchreSiltworks} from './ochre-siltworks-look.mjs';
import {ochreFoldWeight,ochreFoldWestRim,ochreFoldEastNotch,ochreFoldBasin} from './ochre-fold-field.mjs';
import {coatOchreFold} from './ochre-fold-material.mjs';
import {caravanNearest,caravanLength,caravanStart} from './dune-caravan-route.mjs';
import {coatDuneCaravan,buildDuneCaravan} from './dune-caravan-look.mjs';
import {makeFrontierHorizon} from './frontier-horizon.mjs';
import {localSurveySite,surveyEntry,canSurvey} from './frontier-survey-cells.mjs';
import {makeSurveyMotif} from './frontier-survey-motifs.mjs';
import {warmGully,thermalArrival,thermalView,nearThermalSurvey} from './whitecrown-thermal-field.mjs';
import {buildWhitecrownThermals} from './whitecrown-thermal-look.mjs';
import {coatDesertWind} from './desert-wind-surface.mjs';
import {skyshard,skyApproach,skyVista,skyLandY,skyLandingFor,nearSkyMark,skyDeckAt} from './skyshard-reach-field.mjs';
import {buildSkyshardReach} from './skyshard-reach.mjs';
import {trailBounds,trailMetres,nearestRainwoodTrail} from './rainwood-trail-math.mjs';
import {coatRainwoodTrail,buildRainwoodTrailMarks} from './rainwood-trail-look.mjs';
import {thread,threadStart,threadLookout,threadEast,threadGround,threadAllows,threadIsOccupied} from './rainwood-thread-route.mjs';
import {buildThreadbridge} from './rainwood-threadbridge.mjs';
import {makeFrontierSurveyor} from './frontier-surveyor.mjs';
import {viewFor} from './frontier-surveyor-pose.mjs';
import {buildBrasswaterHerd} from './brasswater-oryx.mjs';
import {makeFrontierWeatherSky,weatherFor} from './frontier-weather.mjs';
import {readGraphicsChoice,makeRenderBudget} from './frontier-render-budget.mjs';
import {springPosition,springEntry,springInterior,springShore,springFloor,springAllows,nearSpringWheel} from './brasswater-spring-route.mjs';
import {buildSpringCourt} from './brasswater-spring-court.mjs';
import {brasswater,brasswaterWorld,brasswaterRadius} from './brasswater-basin.mjs';
import {buildBrasswaterPalms,oasisBreeze} from './brasswater-palms.mjs';
import {buildBrasswaterSoundings} from './brasswater-soundings.mjs';
import {attachExpeditions} from './frontier-ledger-ui.mjs';
import {windGarden,duneLiftEntry,duneLiftVista,windLiftY,windLiftAllows,stepWindLift,canTurnLift,onSkyDeck,stroke} from './coralglass-lift-route.mjs';
import {buildWindGarden} from './coralglass-wind-garden.mjs';
import {makeHighfoldStorm,spindriftAllows} from './highfold-spindrift.mjs';
import {iceGallery,iceApproach,iceVista,iceExit,iceBed,iceLocal,iceFloorFor,icePlayerAllowed,inIceGallery,terrainIcePortals} from './highfold-ice-route.mjs';
import {buildHighfoldIceGallery} from './highfold-ice-gallery.mjs';
import {buildReedwaterFlock} from './reedwater-crane.mjs';
import {cairnPort,cairnVisit,cairnVista,farFoot,returnBearing,cairnDeck,cairnOnFoot,cairnMoorable,atCairnMark,cairnDeckAllows,cairnHullAllows} from './blackglass-cairn-route.mjs';
import {makeCairnWatch} from './blackglass-cairn-watch.mjs';
import {meridian,meridianEntry,meridianVista,meridianDeck,atMeridianWheel,meridianAllows} from './sable-meridian-field.mjs';
import {buildSableMeridian} from './sable-meridian.mjs';
import {reedwaterRookery,reedwaterWalk,reedwaterVista,onRookery,rookeryDeckAt,rookeryAllowed,atReedwaterGate,localRookery,dockGate,walkRookeryY} from './reedwater-crossing.mjs';
import {createReedwaterRookery} from './reedwater-rookery.mjs';
import {forestFloor} from './fogroot-floor.mjs';
import {fogrootStrength,forestEntry} from './fogroot-field.mjs';
import {rootedFogroot} from './fogroot-canopy.mjs';
import {attachFrontierAtlas} from './frontier-atlas.mjs';
import {makeSaltMeadow,breezeTime} from './blackglass-saltmeadow.mjs';
import {quay,dockEntry,berth,berthWalk,quaySurface,canEmbark,canDisembark,hullAdmissible,skiffStep,skiffStepUsingHull,skiffFrameBudget} from './blackglass-skiff-route.mjs';
import {makeBlackglassPier,makeBlackglassSkiff} from './blackglass-skiff.mjs';
import {terrainTriangles} from './terrain-triangles.mjs';
import {outerEntry} from './outer-entry.mjs';
import {buildBlackglassSignal,signal,station,signalEntry,signalVisibleSeat,atSignal,signalCanAdvance} from './blackglass-signal.mjs';
import {buildBlackglassSoundings} from './blackglass-soundings.mjs';
import {coastEntry,blackglassRegion} from './blackglass-coast.mjs';
import {coatFrontierLithology} from './frontier-lithology.mjs';
import * as T from 'three';
import {growFrontierWoodland} from './frontier-woodlands.mjs';
import {buildRainwoodCascade} from './rainwood-cascade.mjs';
import {sailStep,makeSurveySail} from './survey-sail.mjs';
import {createBridgewatchOutpost,outpostCanAdvance,outpostEntry,fire} from './bridgewatch-outpost.mjs';
import {makeRegionFormations} from './region-formations.mjs';
import {climate} from './frontier-climate.mjs';
import {coverGorgeChunk} from './gorge-ground-cover.mjs';
import {rampY,bridgeEntry,bridgeCanAdvance,HALF_ROUTE,RAMP} from "./wayfarer-traversal.mjs";
import {createWayfarerArches,ford} from './wayfarer-arches.mjs';
import {TILE,WATER,SPAWN,windowPlan,land,height,groundAtWalk,tileHeight,renderedHeight,move,noise,clip,mix,latticeHeightStats} from './world.mjs';

const renderURL=new URLSearchParams(location.search);
let priorGraphics=null;try{priorGraphics=localStorage.getItem('wildshard-frontier-graphics');}catch{}
const coarsePointerMedia=matchMedia('(pointer: coarse)');
const graphics=makeRenderBudget({mode:readGraphicsChoice(renderURL.get('graphics'),priorGraphics),base:devicePixelRatio,coarse:coarsePointerMedia.matches});
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(graphics.state().pixelRatio);renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.10;renderer.shadowMap.enabled=true;renderer.shadowMap.autoUpdate=false;
document.body.prepend(renderer.domElement);
const scene=new T.Scene(),camera=new T.PerspectiveCamera(62,innerWidth/innerHeight,.38,3300);
scene.fog=new T.FogExp2('#98afba',.00066);
const sail=makeSurveySail(),iceCandle=new T.PointLight('#bad9e5',0,12.8,1.63);
iceCandle.position.set(.12,.26,-.32);camera.add(sail,iceCandle);scene.add(camera);
const skyFill=new T.HemisphereLight('#d6e6f0','#6e7360',1.98);scene.add(skyFill);
const sun=new T.DirectionalLight('#ffe5b8',2.37);sun.position.set(-440,360,-240);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.26;sun.shadow.bias=-.00024;Object.assign(sun.shadow.camera,{left:-190,right:190,top:144,bottom:-144,near:2,far:710});sun.shadow.camera.updateProjectionMatrix();scene.add(sun,sun.target);
const qualityPicker=document.querySelector('#graphics-quality');qualityPicker.value=graphics.state().mode;
let appliedScale=graphics.state().pixelRatio;
function applyGraphics(){
 const q=graphics.state();
 if(appliedScale!==q.pixelRatio){
  appliedScale=q.pixelRatio;renderer.setPixelRatio(q.pixelRatio);renderer.setSize(innerWidth,innerHeight);
 }
 if(sun.shadow.mapSize.x!==q.shadowSide){
  sun.shadow.mapSize.set(q.shadowSide,q.shadowSide);
  if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}
  renderer.shadowMap.needsUpdate=true;
 }
 qualityPicker.title=q.mode==='auto'?'Automatically adjusts drawing resolution':'Manual '+q.mode+' drawing quality';
}
qualityPicker.addEventListener('change',()=>{graphics.select(qualityPicker.value);applyGraphics();
 try{localStorage.setItem('wildshard-frontier-graphics',qualityPicker.value);}catch{}
});
applyGraphics();
const tiles=new Map(),offset=new T.Vector2(),liveWorld=new T.Group();
scene.add(liveWorld);
const wayfarer=createWayfarerArches();liveWorld.add(wayfarer.mesh);
const outpost=createBridgewatchOutpost();liveWorld.add(outpost.root);
let blackglassSignal;
const horizonField=makeFrontierHorizon();liveWorld.add(horizonField.root);
const thunderPineReviewEntry=()=>{const a=blueFaultSeat(977),b=blueFaultSeat(1004);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.053};};
const windcrestToFrostglassFlight=()=>{const a=THUNDER_LOOKOUT_MARK,b=FROSTGLASS_MARK;return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.067};};
const chalkToThunderFlight=()=>{const a=EMBER_CHALK_MARK,b=THUNDER_MARK;return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.04};};
const gypsumSaddleReviewEntry=(s=gypsumSouth-9)=>{const a=gypsumRouteSeat(s),b=gypsumRouteSeat(s+33);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.04};};
let harborNetRacks,harborWindCloth,harborLoading,ridgeCascade,harborSeawalls,lowerHarborGallery,lowerHarbor,hinterlandCedars,needleClimb,needleLanding,clifftopScrub,chartCourt,quinceCourts,chartRelay,sailmakersStreet,sailmakersRow,coldwaterOverlook,coldwaterHillside,coldwaterThresholdSetts,coldwaterThreshold,coldwaterShingle,coldwaterCedars,frostglassLanternArch,coldwaterTidalMarket,coldwaterHeadlands,coldwaterLockhouse,frostSkiff,frostQuays,blueFaultspan,thunderPines,chalkWayhouse,gypsumScrub,chalkWindow,emberHoist,emberTalus,emberRustspan,emberGauge,emberBankLife,staveFishery,staveStrata,nacreOuterHarp,ridgeRest,nacreRoadTravellers,nacreFairwayBuoys,nacreCoastSkiff,nacreLanding,nacreSaltMarket,tarnSurveyor,morrowTrailRocks,headwaterTrail,morrowTarn,fallbank,morrowMist,morrowFalls,morrowBridge,nacreGannets,nacreLantern,veilClimb,nacreGrotto,veilArch,skiff,pier,rookery,astrarium,cairnWatch,reedFlock,iceCave,highfoldStorm,coralGarden,springCourt,oryxHerd,surveyor,threadbridge,rainwoodMarks,skyReach,thermalGully,fieldSite,caravan,siltWheel,cypressGrove,canopyWalk,migration,marketExchange,roadMarkers,packTrain,marketBotany,russetCliffTrail,russetSurveyCourt,stillreedCauseway,stillreedVegetation,stillreedBirds,stillreedSignalTower,cinderPrisms,cinderTrail,cinderVapour,cinderFaultArch,cinderKilnQuarter,skyrimeSeracs,skyrimeTrail,skyrimeFlurries,skyrimeRefuge,skyrimeFirGrove,stillreedBank,ivoryRim,ivoryRimProgress,ivoryObservatory,saltglassPier,saltglassLanding,saltglassBoat,saltglassMangrove,eastSpitBeacon,saltglassDunePalms,saltglassAnchoredCutter,eastSpitArcades,fernreachWhitewater,fernreachCedarBanks,fernreachStonebridge,fernreachSedges,fernreachClimb,glassCoilOrganCliffs,cinderway,arcWindGate,ashwindStation,saddlePlants,arcSurveySill,glassShoreBeacons,glassReedBanks,crownRimTrail,crownFaultOrgan,crownFescue,crownSteamField,cloudrootCanopy,cloudStonebrook,cloudBridge,cloudFernBanks,cloudMill,cloudPostRoad,cloudSedge,cloudFallsWay,cloudFallstone,kestrelRunnel,kestrelJunipers,kestrelWaystone,kestrelTalus,kestrelRoad,opalLakes,opalSinter,opalRimPath,opalSpillways,opalGauges,opalCypress,opalPier,opalIbises,opalPunt,opalReedBeds;
let takingSurvey=false,stillreedRelaySaved=false;
try{stillreedRelaySaved=localStorage.getItem('wildshard-stillreed-relay')==='lit';}catch{}
const stillreedRelay=makeStillreedRelay(stillreedRelaySaved);
let reedwaterBlindOpen=false;
try{reedwaterBlindOpen=localStorage.getItem('wildshard-reedwater-blind')==='open';}catch{}
let siltActive=false;
try{siltActive=localStorage.getItem('wildshard-siltwheel')==='on';}catch{}
let caravanCurrent=-1;
const marketNotebook=new Map();
try{for(const q of JSON.parse(localStorage.getItem('wildshard-market-notebook')??'[]').slice(-48))
 if(typeof q.id==='string'&&q.id.startsWith('market:')&&Number.isFinite(q.x)&&Number.isFinite(q.z)&&typeof q.name==='string')marketNotebook.set(q.id,q);}catch{}
function recordMarket(site){
 if(marketNotebook.has(site.id))return;
 const {id,x,z,name}=site;marketNotebook.set(id,{id,x,z,name});
 try{localStorage.setItem('wildshard-market-notebook',JSON.stringify([...marketNotebook.values()].slice(-48)));}catch{}
}

const recordedSurvey=new Map();
try{for(const p of JSON.parse(localStorage.getItem('wildshard-field-surveys')??'[]').slice(-96))if(Number.isFinite(p.x)&&Number.isFinite(p.z)&&typeof p.id==='string'&&typeof p.name==='string')recordedSurvey.set(p.id,p);}catch{}
const inspectSurveyor=renderURL.get('surveyor')==='portrait';
let viewMode=inspectSurveyor?'third':'first',surveyorSpeed=0;
const cascade=buildRainwoodCascade();liveWorld.add(cascade.root);
const coals=new T.Mesh(new T.SphereGeometry(.62,17,10),new T.MeshStandardMaterial({color:'#7f4d3c',emissive:'#b33e19',emissiveIntensity:.38,roughness:.91}));
coals.position.set(fire.x,fire.y-.01,fire.z);coals.scale.set(1,.27,1);liveWorld.add(coals);
const flame=new T.Mesh(new T.ConeGeometry(.385,.55,13).translate(0,.21,0),new T.MeshBasicMaterial({color:'#e08a3a',transparent:true,opacity:.76,side:T.DoubleSide}));
flame.position.set(fire.x,fire.y+.14,fire.z);liveWorld.add(flame);
const rampSurface=new T.MeshStandardMaterial({color:'#a2967f',roughness:.93,side:T.DoubleSide});
for(const [a,b] of [[ford.west-RAMP,ford.west],[ford.east,ford.east+RAMP]]){
 const pos=[],ix=[];
 for(let i=0;i<=32;i++){
  const x=mix(a,b,i/32);
  for(const dz of [-HALF_ROUTE,0,HALF_ROUTE])pos.push(x,rampY(x,ford.z+dz)+.025,ford.z+dz);
  if(i)for(let j=0;j<2;j++){const k=i*3+j;ix.push(k-3,k,k-2,k,k+1,k-2);}
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(pos,3)).setIndex(ix);g.computeVertexNormals();
 const ramp=new T.Mesh(g,rampSurface);ramp.receiveShadow=true;liveWorld.add(ramp);
}
const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.93});
coatRainwoodTrail(terrainIcePortals(coatFrontierLithology(material,offset,renderURL.get("terrain-normals")!=="legacy",renderURL.get("frost-mist")!=="off")));
if(new URLSearchParams(location.search).get("sand")!=="legacy")coatDesertWind(material);
coatDuneCaravan(material);coatOchreFold(material);if(new URLSearchParams(location.search).get("siltFloor")!=="legacy")coatSiltworksFloor(material);
if(new URLSearchParams(location.search).get("powder")!=="legacy")coatFrontierGlacialPowder(material,new URLSearchParams(location.search).get("powder")==="bands");
const setMarketRoad=coatMarketRoad(material);
coatRussetEscarpment(material);
coatCinderBasin(material);
coatIvoryGorge(material);
coatFernreachCliffs(material);
coatGlasscoil(material);
coatArcBasalt(material);
coatCloudrootGround(material);
coatKestrelStrata(material);
coatOpalTravertine(material);
coatVeilbreak(material);
coatNacreRock(material);
coatEmberFan(material);
coatMorrowpine(material);
coatSaltglassSand(material);
coatSkyrimeTrough(material);
coatStillreedFloodplain(material);
const setCliffPath=coatCliffPath(material);
coatThunderglass(material);
coatFrostglass(material);
horizonField.detailWith(material,offset);
const frost=new T.Color('#b5c0bd'),ochre=new T.Color('#a26e44'),moss=new T.Color('#3d694d');
const macroTones=[['#737857','#575b62','#b8cad1'],['#bd8d50','#b1734c','#cca17c'],['#466346','#527556','#809379'],['#605c4d','#535056','#89817c']].map(a=>a.map(p=>new T.Color(p)));
const lakeLoam=new T.Color('#526b44'),lakeSand=new T.Color('#9a8357'),lakeWet=new T.Color('#62634e');
const lava=new T.Color('#474440'),peat=new T.Color('#647246'),coastSand=new T.Color('#857c69');
const low=new T.Color('#49633d'),lush=new T.Color('#52754b'),dry=new T.Color('#92845c'),stone=new T.Color('#938d75'),high=new T.Color('#b5ad93'),shore=new T.Color('#797762');
const smoothTerrain=(a,b,y)=>{const q=clip((y-a)/(b-a));return q*q*(3-2*q);};
function ground(cx,cz,n){
 const p=[],colors=[],ix=[];
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=(cx+i/n)*TILE,z=(cz+j/n)*TILE,v=land(x,z),y=i&&j&&i<n&&j<n?v.y:tileHeight(cx,cz,i,j,n);
  const c=low.clone().lerp(lush,clip(v.moisture*1.27)).lerp(dry,noise(x*.004,z*.004)*.49);
  const eco=climate(x,z,v),w=eco.w;
  c.lerp(moss,w[2]*.76).lerp(ochre,w[1]*.82).lerp(frost,w[0]*.88);
  if(y<WATER+10)c.lerp(shore,clip((WATER+10-y)/13)*.78);
  c.lerp(stone,clip((y-66)/71)*.68*(1.-w[0]*.6)).lerp(high,clip((y-135)/82)*.60*(1.-w[0]*.58));
  if(eco.macro?.weight>0){
   const tint=new T.Color(0,0,0);
   for(let k=0;k<4;k++)if(eco.macro.blend[k]>.00001){
    const [shade,cliff,snow]=macroTones[k];
    const strata=k===0?smoothTerrain(98,270,y):smoothTerrain(32,158,y);
    const pigment=shade.clone().lerp(cliff,strata*.88).lerp(snow,smoothTerrain(160,333,y)*.83);
    tint.add(pigment.multiplyScalar(eco.macro.blend[k]));
   }
   tint.multiplyScalar(.87+noise(x*.005,z*.005)*.28);
   c.lerp(tint,eco.macro.weight);
  }
  if(eco.maritime>0){
   const coast=lava.clone().lerp(peat,clip((y-10)/55)*.62+noise(x*.008,z*.008)*.14);
   coast.lerp(coastSand,Math.exp(-((y-11)**2)/69)*.79);
   c.lerp(coast,eco.maritime);
  }
  if(eco.oasis>.014){
   const shore=smoothTerrain(WATER+.35,WATER+3.5,y),dry=smoothTerrain(WATER+5.5,WATER+17.3,y),hue=lakeWet.clone().lerp(lakeLoam,shore*.82).lerp(lakeSand,dry*.81);
   hue.multiplyScalar(.88+.26*noise(x*.021-34,z*.021+31));
   c.lerp(hue,eco.oasis*.87);
  }
  if(i&&j){const k=j*(n+1)+i,a=k-n-1;ix.push(a-1,k-1,a,a,k-1,k);}
  p.push(i*TILE/n,y,j*TILE/n);colors.push(...c.toArray());
 }
 const g=new T.BufferGeometry().setAttribute('position',new T.Float32BufferAttribute(p,3)).setAttribute('color',new T.Float32BufferAttribute(colors,3)).setIndex(ix);
 g.computeVertexNormals();
 // Analytic normals are shared at borders regardless of tessellation.
 const normal=g.attributes.normal;
 for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
  const x=(cx+i/n)*TILE,z=(cz+j/n)*TILE,a=height(x-2,z)-height(x+2,z),b=height(x,z-2)-height(x,z+2),l=Math.hypot(a,4,b);
  normal.setXYZ(j*(n+1)+i,a/l,4/l,b/l);
 }
 g.computeBoundingSphere();
 const mesh=new T.Mesh(g,material);mesh.receiveShadow=true;return mesh;
}
let saltglassDepthRequested=false;
let frostSoundings=null,frostSoundingsReady=false,frostHarborSoundings=null,frostHarborReady=false;
const waterMirror=makeFrontierWaterMirror(scene,WATER);
const water=new T.Mesh(new T.PlaneGeometry(TILE*13,TILE*13).rotateX(-Math.PI/2),new T.ShaderMaterial({
 uniforms:{clock:{value:0},origin:{value:offset},fogColor:{value:new T.Color('#98afba')},skyReflection:{value:new T.Color('#98afba')},modernSky:{value:0},coast:{value:0},soundings:{value:null},stillreedSoundings:{value:null},stillreedWet:{value:0},saltglassSoundings:{value:null},saltglassWet:{value:0},saltglassWake:{value:0},glassWater:{value:0},glassDepth:{value:null},gloam:{value:0},fen:{value:0},oasis:{value:0},oasisDepth:{value:null},mirrorMap:{value:waterMirror.texture},mirrorProject:{value:waterMirror.project},mirrorActive:{value:0},longwaterMirror:{value:0},boatShell:{value:new T.Vector4()},boatSeaOffset:{value:0},boatWet:{value:0},frostHullMaskActive:{value:0},frostHullInverse:{value:new T.Matrix4()},swimmer:{value:new T.Vector4()},swimWake:{value:0},frostTideSoundings:{value:null},frostHarborDepth:{value:null},frostHarborReady:{value:0},frostTideReady:{value:0},frostWaves:{value:renderURL.get("frost-water")==="flat"?0:1},frostMarine:{value:renderURL.get("frost-mist")==="off"?0:1},waterSun:{value:new T.Vector3(-.65,.5,-.4)}},
 vertexShader:`varying vec3 surf; void main(){vec4 q=modelMatrix*vec4(position,1.);surf=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}`,
 fragmentShader:`uniform float clock;uniform vec2 origin;uniform vec3 fogColor,skyReflection;uniform float coast,modernSky;uniform sampler2D soundings;uniform float gloam;uniform vec3 waterSun;uniform vec4 boatShell;uniform float frostHullMaskActive;uniform mat4 frostHullInverse;uniform float boatSeaOffset,boatWet,fen,oasis;uniform sampler2D oasisDepth;
 uniform sampler2D mirrorMap;uniform mat4 mirrorProject;uniform float mirrorActive,swimWake,longwaterMirror,frostWaves,frostMarine,frostTideReady;uniform sampler2D frostTideSoundings,frostHarborDepth;uniform float frostHarborReady;uniform vec4 swimmer;varying vec3 surf;
 ${stillreedWaterVariables}
 ${saltglassWaterDecl}
 ${glassCoilWaterDecl}
 ${FROST_MARINE_LAYER_GLSL}
 void main(){
 vec2 p=surf.xz+origin;
 ${FROST_SKIFF_WATER_MASK_GLSL}
 if(boatWet>.5){
  vec2 dd=p-boatShell.xy;
  float u=dd.x*boatShell.w-dd.y*boatShell.z,v=dd.x*boatShell.z+dd.y*boatShell.w;
  if(v>-3.72&&v<3.5&&abs(u)<1.40) {
   float w,stem,b;
   if(v< -2.6){b=smoothstep(-3.77,-2.61,v);w=mix(.194,1.08,b);stem=mix(.30,.06,b);}
   else if(v< -1.1){b=smoothstep(-2.6,-1.11,v);w=mix(1.08,1.38,b);stem=mix(.06,0.,b);}
   else if(v<.4){b=smoothstep(-1.11,.35,v);w=mix(1.38,1.36,b);stem=mix(0.,.025,b);}
   else if(v<1.76){b=smoothstep(.35,1.76,v);w=mix(1.36,1.08,b);stem=mix(.025,.14,b);}
   else if(v<2.91){b=smoothstep(1.76,2.91,v);w=mix(1.08,.66,b);stem=mix(.14,.33,b);}
   else {b=smoothstep(2.91,3.74,v);w=mix(.66,.24,b);stem=mix(.33,.71,b);}
   float height=clamp((.52-boatSeaOffset-stem*.94)/(1.12-stem*.34),0.,1.);
   float section=w*sin(pow(height,1./1.39)*1.53938)-.035;
   if(abs(u)<section)discard;
  }
 }
 float a=sin(p.x*.232+p.y*.27-clock*1.1),b=sin(p.x*.13-p.y*.34-clock*.71),c=sin(p.x*.92+p.y*.63-clock*1.8);
 vec3 N=normalize(vec3(.018*a+.025*c,1.0,.023*b+.016*a));
 vec3 V=normalize(cameraPosition-surf);
 float f=pow(1.-clamp(dot(N,V),0.,1.),3.1),sun=pow(max(0.,dot(reflect(-normalize(waterSun),N),V)),105.);
 float stream=.5+.5*sin(p.y*.135+(p.x*.04+a*.27)+clock*.5);
 float glint=pow(max(0.,a*b*c),6.)*(1.-f);
 vec3 rgb=mix(vec3(.049,.174,.145)+vec3(.048,.075,.063)*stream,vec3(.24,.405,.467),f*.79)+vec3(.57,.5,.32)*sun+vec3(.10,.17,.15)*glint;
 if(fen>.002){
  vec3 bog=mix(vec3(.042,.145,.103)+vec3(.104,.133,.077)*stream*.31,vec3(.29,.42,.38),f*.68);
  rgb=mix(rgb,bog,fen);
 }
 ${stillreedWaterColours}
 if(oasis>.004){
  vec2 map=(p-vec2(-19610.,-10100.))/1300.,uv=clamp(map,0.,1.);
  float depth=texture2D(oasisDepth,uv).r*28.-14.;
  float near=exp(-max(0.,depth)*.48);
  float pulse=sin(p.x*.21+p.y*.13+clock*.83)+.45*sin(p.y*.47-p.x*.18-clock*.43);
  float sparkle=max(0.,pulse-.79);
  vec3 shade=mix(vec3(.018,.105,.111)+vec3(.018,.073,.059)*stream*.42,vec3(.118,.213,.132),near);
  shade=mix(shade,vec3(.31,.49,.49),f*.58);
  shade+=vec3(.35,.40,.26)*near*sparkle*.08+vec3(.55,.46,.25)*sun*.58;
  rgb=mix(rgb,shade,oasis);
 }
 // Alkaline mineral pools take colour from the Ochre basin, not the open sea.
 vec2 foldWater=(p-vec2(-1080.,19480.))/vec2(754.,1008.);
 float foldPool=1.-smoothstep(.59,.91,length(foldWater));
 if(foldPool>.001){
  float ribbon=.5+.5*sin(p.y*.093+p.x*.186+clock*.65+a*.7);
  float glimmer=smoothstep(.90,1.,ribbon)*.104;
  vec3 shade=mix(vec3(.035,.212,.173),vec3(.107,.353,.268),stream*.38+.17*b);
  shade=mix(shade,vec3(.42,.44,.36),f*.53)+vec3(.56,.61,.40)*glimmer;
  rgb=mix(rgb,shade,foldPool*.90);
 }
 float storm=.58*sin(p.x*.072+p.y*.094-clock*.94)+.27*sin(p.x*.193-p.y*.071+clock*1.23)+.15*sin(p.y*.64+p.x*.52-clock*1.9);
 if(coast>.005){
  vec2 uv=(p-vec2(6740.,5420.))/vec2(6680.,5480.);
  float sounding=texture2D(soundings,clamp(uv,0.,1.)).r*120.-60.;
  vec2 v=vec2(p.x*.082+p.y*.066,p.y*.19-p.x*.12);
  float crests=sin(v.x+sin(v.y*.77+sin(v.x*.41)*.24)*.87+sin(v.x*.61-v.y*.54)*.62-clock*.78);
  crests=pow(max(0.,crests),6.);
  float shoal=exp(-max(0.,sounding)/13.);
  float wash=clamp(1.16-max(0.,sounding)/3.1,0.,1.)*.54+crests*shoal*.39;
  vec3 ocean=mix(vec3(.019,.091,.137)+vec3(.018,.052,.046)*(.48+.52*storm),vec3(.031,.231,.208),shoal*.88);
  ocean=mix(ocean,vec3(.27,.39,.46),f*.67);
  ocean+=vec3(.62,.73,.69)*wash+vec3(.83,.67,.39)*sun*.55;
  ocean=mix(ocean,ocean*vec3(.65,.79,.98)+vec3(.87,.47,.18)*pow(sun,.24)*.28,gloam*.83);
  rgb=mix(rgb,ocean,coast);
 }
 ${saltglassWaterHook}
 ${glassCoilWaterHook}
 ${nacreWaterColours}
 ${emberFanWater}
 float frostWaterMask=0.,frostFresnel=0.,frostRoughness=0.,frostShallows=0.;vec2 frostChop=vec2(0.);
 ${frostglassWaterLight}
 float longwaterSurfaceMask=0.;
 ${morrowWaterColours}
 float d=distance(cameraPosition,surf);
 if(swimWake>.001){
  vec2 off=p-swimmer.xy;
  float along=dot(off,swimmer.zw),across=dot(off,vec2(swimmer.w,-swimmer.z));
  float tail=clamp(-along,0.,10.),width=.65+tail*.66;
  float fade=(1.-smoothstep(5.,12.,tail))*(1.-smoothstep(.4,1.2,along))*exp(-abs(across)/(width+.21));
  float sideR=abs(across);
  float rip=.65*sin(along*1.62+sideR*5.8-clock*4.9)+.23*sin(across*17.8+along*11.3-clock*12.6);
  float arms=smoothstep(.32,.72,rip)*exp(-pow((sideR-.53-tail*.23)/( .23+.13*tail),2.));
  float foam=arms*(.41+.59*pow(max(.03,sin(across*36.7+along*7.2+clock*9.8)),2.));
  rgb+=vec3(.15,.22,.21)*fade*foam*swimWake*.66;
 }
 if(mirrorActive>.001){
  vec4 q=mirrorProject*vec4(surf,1.);
  if(q.w>.01){
   vec2 uv=q.xy/q.w+vec2(.007*a+.003*c,.009*b+.004*a)/(1.+.003*d);
   if(frostWaves>.5)uv+=frostChop*.084/(1.+.00088*d);
   float bounds=smoothstep(.020,.089,min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y)));
   float lakeLink=(1.-smoothstep(215.,907.,d))*(.32+.31*f+.17*stillreedWet*f);
   float bayLink=frostWaterMask*(1.-smoothstep(385.,1620.,d))*mix(.39+.51*f,.27+.60*frostFresnel,step(.5,frostWaves));
   float normalLink=max(lakeLink,bayLink);
   float longwaterLink=longwaterSurfaceMask*(1.-smoothstep(280.,1340.,d))*(.22+.62*f);
   float waterLink=bounds*mix(normalLink,longwaterLink,longwaterMirror)*(1.-.51*frostShallows);
   uv+=longwaterMirror*longwaterSurfaceMask*vec2(.003*cos(p.y*.064+clock*.93+b*.4),.0026*sin(p.x*.082-clock*.66+a*.6));
   vec3 landscape=texture2D(mirrorMap,clamp(uv,0.,1.)).rgb;
   if(frostWaves>.5&&frostWaterMask>.004){
    vec2 blur=(frostRoughness/(1.+d*.0015))*vec2(.069,.036);
    vec3 other=texture2D(mirrorMap,clamp(uv+blur,0.,1.)).rgb;
    landscape=mix(landscape,other,.26*frostWaterMask);
   }
   rgb=mix(rgb,landscape*vec3(.84,.95,.93),waterLink*mirrorActive);
  }
 }
 rgb=mix(rgb,skyReflection*.58+.15*rgb,modernSky*f*mix(.31,.16,frostWaterMask));
 rgb=mix(rgb,fogColor,1.-exp(-d*d*mix(.0000004356,.000000263,gloam)));
 if(frostMarine>.5&&frostWaterMask>.001){
  vec3 worldEye=cameraPosition+vec3(origin.x,0.,origin.y);
  float mist=frostMarineOpticalDepth(worldEye,vec3(p.x,surf.y,p.y));
  rgb=mix(rgb,fogColor,mist*.48*frostWaterMask);
 }
 gl_FragColor=vec4(rgb,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));
water.position.y=WATER;scene.add(water);
const sky=new T.Mesh(new T.SphereGeometry(3130,52,27),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{clock:{value:0},coast:{value:0},gloam:{value:0}},
 vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 d;uniform float clock;uniform float coast;uniform float gloam;
 float h(vec2 q){vec3 p=fract(q.xyx*vec3(.1031,.11369,.13787));p+=dot(p,p.yzx+19.19);return fract((p.x+p.y)*p.z);}
 float n(vec2 p){vec2 u=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(u),h(u+vec2(1.,0.)),f.x),mix(h(u+vec2(0.,1.)),h(u+1.),f.x),f.y);}
 void main(){
 vec3 v=normalize(d);float u=clamp(v.y,0.,1.);
 vec3 col=mix(vec3(.59,.70,.72),vec3(.139,.336,.52),pow(u,.55));
 col=mix(col,mix(vec3(.63,.74,.78),vec3(.091,.24,.39),pow(u,.50)),coast);
 vec3 ss=normalize(mix(vec3(-.59,.48,-.41),vec3(-.81,.22,-.55),gloam));float s=clamp(dot(v,ss),0.,1.);
 col+=vec3(.86,.59,.35)*pow(s,14.)*.40+vec3(.9,.76,.50)*smoothstep(.9991,.9997,s);
 vec3 dusk=mix(vec3(.61,.51,.45)+vec3(.26,.108,.034)*pow(s,4.),vec3(.048,.123,.230),pow(u,.53));
 dusk+=vec3(.42,.21,.08)*pow(s,12.)*(.43+.57*exp(-u*u*6.0));
 col=mix(col,dusk,gloam);
 if(u>.018){vec2 p=v.xz/(u+.18)*3.0+vec2(clock*.0074,.04);
 float cloud=n(p)*.55+n(p*2.18+7.)*.26+n(p*5.27-12.)*.14+n(p*13.1)*.05;
 float veil=smoothstep(.48,.68,cloud)*smoothstep(.02,.52,u)*.88;
 vec3 cloudy=mix(vec3(.56,.64,.69),vec3(.91,.90,.84),smoothstep(.59,.79,cloud));
 vec3 duskCloud=mix(vec3(.17,.205,.258),vec3(.74,.45,.29),smoothstep(.49,.57,cloud)*(.36+.64*pow(s,2.1)));
 col=mix(col,mix(cloudy,duskCloud,gloam),veil);
 }
 col+=vec3(1.,.64,.25)*smoothstep(.9989,.99973,s)*gloam;
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
}));
sky.renderOrder=-10;scene.add(sky);
const legacyWeather=renderURL.get('weather')==='legacy',weatherSky=makeFrontierWeatherSky(offset,{frostVolume:renderURL.get('frost-sky')!=='flat'});
weatherSky.root.visible=!legacyWeather;sky.visible=legacyWeather;scene.add(weatherSky.root);
water.material.uniforms.modernSky.value=legacyWeather?0:1;
const weatherDirection=new T.Vector3();

const locationOptions=new URLSearchParams(location.search),lateCoast=locationOptions.get('light')!=='day';
const mode=locationOptions.get('entry'),vista=mode==='wayfarer',crossing=mode==='bridge-west';
const expeditions={
 ...outerEntry,
 'russet-bluff-path':mode==='russet-bluff-path'?cliffPathSeat(solveRussetCliff(),1):null,
 'russet-bluff-edge':mode==='russet-bluff-edge'?(()=>{
  const m=fieldMarket(11,7),p=solveRussetCliff(m);if(!p)return null;
  const e=cliffPathSeat(p,p.length);
  return {...e,yaw:Math.atan2(m.x-e.x,m.z-e.z),pitch:-.11};
 })():null,
 'russet-overlook':mode==='russet-overlook'?russetEscarpmentSeat(mode):null,
 'russet-cliff-foot':mode==='russet-cliff-foot'?russetEscarpmentSeat(mode):null,
 'frontier-exchange-pack':mode==='frontier-exchange-pack'?(()=>{
  const m=fieldMarket(11,7),r=marketRoad(m);return r?packReviewEntry(m,r):null;
 })():null,
 'frontier-exchange-road':mode==='frontier-exchange-road'?roadReviewEntry():null,
 'skyrime-moraine':mode==='skyrime-moraine'?{...skyrimeSeat(-45,232),yaw:1.93,pitch:-.039}:null,
 'skyrime-refuge':mode==='skyrime-refuge'?refugeEntry():null,
 'skyrime-moraine-traverse':mode==='skyrime-moraine-traverse'?skyrimeTrailEntry():null,
 'skyrime-serac-valley':mode==='skyrime-serac-valley'?{...skyrimeSeat(-29,454),yaw:1.42,pitch:.117}:null,
 'skyrime-ice-tongue':mode==='skyrime-ice-tongue'?{...skyrimeSeat(-69,562),yaw:1.93,pitch:.023}:null,
 'skyrime-market':mode==='skyrime-market'?marketEntry('approach','skyrime'):null,
 'stillreed-floodplain':mode==='stillreed-floodplain'?{...stillreedSeat(-97,112),yaw:4.51,pitch:-.083}:null,
 'stillreed-bank-track':mode==='stillreed-bank-track'?stillreedBankEntry():null,
 'stillreed-causeway-west':mode==='stillreed-causeway-west'?causewayEntry(mode):null,
 'stillreed-signal-tower':mode==='stillreed-signal-tower'?stillreedSignalEntry():null,
 'stillreed-causeway-east':mode==='stillreed-causeway-east'?causewayEntry(mode):null,
 'stillreed-waterline':mode==='stillreed-waterline'?{...stillreedSeat(-173,619),yaw:-.055,pitch:-.092}:null,
 'stillreed-bird-blind':mode==='stillreed-bird-blind'?{...stillreedSeat(-151,607),yaw:.15,pitch:.104}:null,
 'stillreed-shoals':mode==='stillreed-shoals'?{...stillreedSeat(-94,417),yaw:4.58,pitch:-.053}:null,
 'stillreed-market':mode==='stillreed-market'?marketEntry('approach','stillreed'):null,
 'cinder-arch-approach':mode==='cinder-arch-approach'?cliffPathSeat(findCinderRimTrail(),382):null,
 'cinder-rim-traverse':mode==='cinder-rim-traverse'?cinderTrailEntry():null,
 'cinder-fault-bank':mode==='cinder-fault-bank'?{...cinderBasinSeat(-61,229),yaw:2.998,pitch:.075}:null,
 'cinder-fault-low':mode==='cinder-fault-low'?{...cinderBasinSeat(-20,545),yaw:3.080,pitch:.132}:null,
 'ivory-sun-rooms':mode==='ivory-sun-rooms'?{x:observatory.x-33,z:observatory.z-10.3,yaw:Math.PI*.50,pitch:.037}:null,
 'ivory-gorge-rim':mode==='ivory-gorge-rim'?ivoryRimEntry():null,
 'ivory-gorge':mode==='ivory-gorge'?ivoryGorgeEntry():null,
 'fernreach-fall-line':mode==='fernreach-fall-line'?fernreachEntry():null,
 'glasscoil-amber-shore':mode==='glasscoil-amber-shore'?glassReedBankReviewSeat():null,
 'glasscoil-rim':mode==='glasscoil-rim'?glassCoilReviewSeat():null,
 'glasscoil-east-arc':mode==='glasscoil-east-arc'?glassArcReviewSeat():null,
 'cinderway':mode==='cinderway'?cinderwayEntry():null,
 'arc-windgate':mode==='arc-windgate'?windGateSeat():null,
 'arc-crown-cirque':mode==='arc-crown-cirque'?crownReviewSeat():null,
 'arc-crown-north-rim':mode==='arc-crown-north-rim'?crownNorthLook():null,
 'arc-crown-steam-field':mode==='arc-crown-steam-field'?crownSteamReviewSeat():null,
 'cloudroot-vale':mode==='cloudroot-vale'?cloudRootReviewSeat():null,
 'cloudroot-high-shoulder':mode==='cloudroot-high-shoulder'?cloudRootVista():null,
 'cloudroot-stonebrook':mode==='cloudroot-stonebrook'?cloudBrookSeat():null,
 'cloudroot-bridge-riverside':mode==='cloudroot-bridge-riverside'?cloudBridgeRiversideSeat():null,
 'cloudroot-bridge':mode==='cloudroot-bridge'?cloudBridgeReviewSeat():null,
 'cloudroot-post-road':mode==='cloudroot-post-road'?cloudPostRoadSeat():null,
 'kestrel-west-rim':mode==='kestrel-west-rim'?kestrelRimSeat():null,
 'opal-north-lookout':mode==='opal-north-lookout'?opalNorthOverlook():null,
 'opal-chalk-vista':mode==='opal-chalk-vista'?opalVistaEntry():null,
 'opal-ibis-bank':mode==='opal-ibis-bank'?opalIbisesEntry():null,
 'opal-punt-landing':mode==='opal-punt-landing'?opalPuntEntry():null,
 'opal-reed-pier':mode==='opal-reed-pier'?opalPierEntry():null,
 'opal-gauge':mode==='opal-gauge'?opalGaugeEntry():null,
 'veilbreak-rain-window':mode==='veilbreak-rain-window'?openRainWindow():null,
 'emberbraid-gypsum-crowns':mode==='emberbraid-gypsum-crowns'?gypsumCrownsReviewEntry():null,
 'emberbraid-gypsum-north-review':mode==='emberbraid-gypsum-north-review'?gypsumSaddleReviewEntry(7590):null,
 'emberbraid-gypsum-saddle':mode==='emberbraid-gypsum-saddle'?gypsumSaddleReviewEntry():null,
 'thunderglass-wind-pines':mode==='thunderglass-wind-pines'?thunderPineReviewEntry():null,
 'frostglass-skiff':mode==='frostglass-skiff'?frostSkiffEntry():null,
 'frostglass-needle-climb':mode==='frostglass-needle-climb'?needleClimbEntry():null,
 'frostglass-needle-belvedere':mode==='frostglass-needle-belvedere'?(()=>{const a=needleClimbWorld(101),b=needleClimbWorld(112);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.055};})():null,
 'frostglass-lower-harbor':mode==='frostglass-lower-harbor'?lowerHarborEntry():null,
 'frostglass-threshold':mode==='frostglass-threshold'?(()=>{const a=coldwaterStep(132),b=coldwaterStep(156);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.055};})():null,
 'frostglass-cedar-bank':mode==='frostglass-cedar-bank'?(()=>{const a=coldwaterStep(COLDWATER_METRES-190),b=coldwaterStep(COLDWATER_METRES-161);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.08};})():null,
 'frostglass-tidal-market':mode==='frostglass-tidal-market'?(()=>{const a=frostglassSeat(620,-692),b=frostglassSeat(620,-665);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.06};})():null,
 'frostglass-cross-quay':mode==='frostglass-cross-quay'?(()=>{const a=frostQuaySeat(0,-13),b=frostQuaySeat(0,18);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.06};})():null,
 'frostglass-twin-quays':mode==='frostglass-twin-quays'?frostQuayEntry():null,
 'frostglass-coldwater-slip':mode==='frostglass-coldwater-slip'?coldwaterEntry():null,
 'frostglass-shore':mode==='frostglass-shore'?frostglassWalkEntry():null,
 'windcrest-frostglass-flight':mode==='windcrest-frostglass-flight'?windcrestToFrostglassFlight():null,
 'thunderglass-windcrest':mode==='thunderglass-windcrest'?windcrestEntry():null,
 'thunderglass-blue-span':mode==='thunderglass-blue-span'?blueSpanEntry():null,
 'thunderglass-blue-fault':mode==='thunderglass-blue-fault'?blueFaultEntry():null,
 'thunderglass-lip':mode==='thunderglass-lip'?thunderWalkEntry():null,
 'emberbraid-chalk-wayhouse':mode==='emberbraid-chalk-wayhouse'?chalkWayhouseEntry():null,
 'emberbraid-chalk-flight':mode==='emberbraid-chalk-flight'?chalkToThunderFlight():null,
 'emberbraid-chalk-window':mode==='emberbraid-chalk-window'?chalkWindowReviewEntry():null,
 'emberbraid-quarry-flight':mode==='emberbraid-quarry-flight'?emberQuarryFlightEntry():null,
 'emberbraid-quarry-scout':mode==='emberbraid-quarry-scout'?emberQuarryScoutEntry():null,
 'emberbraid-rustspan':mode==='emberbraid-rustspan'?rustEntry():null,
 'emberbraid-sluice':mode==='emberbraid-sluice'?gaugeApproachEntry():null,
 'emberbraid-willow-vista':mode==='emberbraid-willow-vista'?emberWillowVistaEntry():null,
 'emberbraid-reed-gate':mode==='emberbraid-reed-gate'?emberTowEntry():null,
 'emberbraid-bar':mode==='emberbraid-bar'?emberSaffronEntry():null,
 'emberbraid-descent':mode==='emberbraid-descent'?emberDescentEntry():null,
 'emberbraid-rim':mode==='emberbraid-rim'?emberRimEntry():null,
 'nacre-stavehaven':mode==='nacre-stavehaven'?stavehavenEntry():null,
 'nacre-outer-harp':mode==='nacre-outer-harp'?nacreHarpEntry():null,
 'nacre-pearl-grotto':mode==='nacre-pearl-grotto'?grottoEntry():null,
 'nacre-pearl-lantern':mode==='nacre-pearl-lantern'?nacreLanternEntry():null,
 'nacre-pearl-narrows':mode==='nacre-pearl-narrows'?nacreBarEntry():null,
 'nacre-seabirds':mode==='nacre-seabirds'?nacreGannetEntry():null,
 'morrowpine-rainsong-bridge':mode==='morrowpine-rainsong-bridge'?morrowSpanEntry():null,
 'morrowpine-feather-falls':mode==='morrowpine-feather-falls'?morrowFallsEntry():null,
 'morrowpine-fallbank':mode==='morrowpine-fallbank'?fallbankEntry():null,
 'morrowpine-headwater':mode==='morrowpine-headwater'?morrowTarnEntry():null,
 'morrowpine-water-survey':mode==='morrowpine-water-survey'?tarnSurveyorEntry():null,
 'morrowpine-crown-rest':mode==='morrowpine-crown-rest'?ridgeRestEntry():null,
 'morrowpine-watershed-trail':mode==='morrowpine-watershed-trail'?headwaterTrailEntry():null,
 'morrowpine':mode==='morrowpine'?morrowEntry():null,
 'nacre-sound':mode==='nacre-sound'?nacreEntry():null,
 'nacre-salt-market':mode==='nacre-salt-market'?nacreSaltMarketEntry():null,
 'nacre-landing-west':mode==='nacre-landing-west'?landingJettyEntry(0):null,
 'nacre-landing-east':mode==='nacre-landing-east'?landingJettyEntry(1):null,
 'nacre-boat-west':mode==='nacre-boat-west'?nacreSkiffEntry(0):null,
 'nacre-boat-east':mode==='nacre-boat-east'?nacreSkiffEntry(1):null,
 'veilbreak-upper-bench':mode==='veilbreak-upper-bench'?veilClimbUpperEntry():null,
 'veilbreak-ladder':mode==='veilbreak-ladder'?veilClimbEntry():null,
 'veilbreak':mode==='veilbreak'?veilEntry():null,
 'opal-rim-head':mode==='opal-rim-head'?opalRimHead():null,
 'opal-rim-trail':mode==='opal-rim-trail'?opalRimEntry():null,
 'opal-chalk-spillway':mode==='opal-chalk-spillway'?opalSpillEntry():null,
 'opal-swim':mode==='opal-swim'?opalSwimEntry():null,
 'opal-terraces':mode==='opal-terraces'?opalArrival():null,
 'kestrel-east-road':mode==='kestrel-east-road'?kestrelRoadEntry():null,
 'kestrel-waystone':mode==='kestrel-waystone'?kestrelWaystoneEntry():null,
 'kestrel-gates':mode==='kestrel-gates'?kestrelArrival():null,
 'cloudroot-folded-falls':mode==='cloudroot-folded-falls'?cloudFallSeat():null,
 'cloudroot-falls-road':mode==='cloudroot-falls-road'?cloudFallsWaySeat():null,
 'cloudroot-mill':mode==='cloudroot-mill'?cloudMillEntry():null,
 'arc-ashwind':mode==='arc-ashwind'?ashwindRouteSeat():null,
 'arc-survey-sill':mode==='arc-survey-sill'?sillReviewSeat():null,
 'glasscoil-shelf-water':mode==='glasscoil-shelf-water'?glassCoilWetStart:null,
 'fernreach-west-climb':mode==='fernreach-west-climb'?(()=>{
   const f=fernTrailPoint(0),t=fernTrailPoint(20),a=fernSeat(f.u,f.v),b=fernSeat(t.u,t.v);
   return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:-.05};})():null,
 'fernreach-lower-bridge':mode==='fernreach-lower-bridge'?fernBridgeEntry():null,
 'fernreach-lower-rapid':mode==='fernreach-lower-rapid'?(()=>{const a=fernSeat(fernValleyCentre(-385)-35,-385),b=fernSeat(fernValleyCentre(-660),-660);return {...a,yaw:Math.atan2(b.x-a.x,b.z-a.z),pitch:.156};})():null,
 'saltglass-islands':mode==='saltglass-islands'?saltglassEntry():null,
 'saltglass-trade-pier':mode==='saltglass-trade-pier'?saltglassTradePierEntry():null,
 'saltglass-ferry':mode==='saltglass-ferry'?saltglassFerryEntry:null,
 'saltglass-wind-houses':mode==='saltglass-wind-houses'?{...saltglassSeat(406,-620),yaw:1.1407963267948966,pitch:.04}:null,
 'saltglass-roadstead':mode==='saltglass-roadstead'?(()=>{const p=saltglassSeat(392,-565);return {...p,yaw:Math.atan2(saltglassCutter.x-p.x,saltglassCutter.z-p.z),pitch:.046};})():null,
 'saltglass-east-light':mode==='saltglass-east-light'?{...saltglassSeat(385,-637),yaw:1.03,pitch:.20}:null,
 'ivory-west-tributary':mode==='ivory-west-tributary'?{...ivoryGorgeSeat(-490,19),yaw:-.54,pitch:.15}:null,
 'ivory-east-tributary':mode==='ivory-east-tributary'?{...ivoryGorgeSeat(280,-17),yaw:.67,pitch:.17}:null,
 'cinder-kiln-arcade':mode==='cinder-kiln-arcade'?{...cinderBasinSeat(0,23),yaw:3.0348937023616234,pitch:.078}:null,
 'cinder-market':mode==='cinder-market'?marketEntry('approach','cinder'):null,
 'frontier-exchange':mode==='frontier-exchange'?marketEntry():null,
 'frontier-exchange-court':mode==='frontier-exchange-court'?marketEntry('court'):null,
 'far-wildlife':mode==='far-wildlife'?migrationFixture():null,
 'far-wildlife-portrait':mode==='far-wildlife-portrait'?migrationPortrait():null,
 'ochre-fold-rim':ochreFoldWestRim,
 'ochre-catchwater-swim':ochreSwimStart,
 'ochre-siltworks-entry':siltWalkIn,
 'ochre-siltworks-court':siltCourtSeat,
 'ochre-siltworks-wheel-view':{x:-1246,z:19318,yaw:1.19,pitch:-.031},
 'ochre-fold-notch':ochreFoldEastNotch,
 'ochre-fold-basin':ochreFoldBasin,
 "blackglass-pier":dockEntry,
 "cairn-watch":cairnVisit,
 "cairn-watch-vista":cairnVista,
 "highfold-ice-entry":iceApproach,
 "whitecrown-thermals":thermalArrival,
 "whitecrown-steam-vista":thermalView,
 "skyshard-approach":skyApproach,
 "skyshard-vista":skyVista,
 "rainwood-thread":threadStart,
 "rainwood-thread-lookout":threadLookout,
 "rainwood-thread-east":threadEast,
 "highfold-ice-core":iceVista,
 "highfold-ice-exit":iceExit,
 "coralglass-lift":duneLiftEntry,
 "coralglass-wind-vista":duneLiftVista,
 "dune-caravan-start":caravanStart,
 "brasswater-spring":springEntry,
 "brasswater-court":springInterior,
 "brasswater-watersteps":springShore,
 "brasswater-herd":{...brasswaterWorld(-154,-164),yaw:.35,pitch:-.12},
 "brasswater-herd-close":{...brasswaterWorld(-165,-128),yaw:-.79,pitch:-.051},
 "brasswater-bank":{...brasswaterWorld(-151,-175),yaw:.35,pitch:.022},
 "brasswater-shore":{...brasswaterWorld(-174,-55),yaw:1.87,pitch:-.014},
 "brasswater-ridge":{...brasswaterWorld(158,131),yaw:-1.72,pitch:-.036},
 ...coastEntry,
 ...forestEntry,
 "reedwater-rookery":reedwaterWalk,
 "reedwater-vista":reedwaterVista,
 "reedwater-canopy-start":canopyRouteStart,
 "reedwater-canopy-blind":canopyBlindVista,
 "reedwater-cypress-waterline":{...onRookery(1.2,100),yaw:3.38,pitch:-.012},
 "reedwater-birdwatch":{...onRookery(0,1.45),yaw:reedwaterRookery.yaw,pitch:-.08},
 "meridian-court":meridianEntry,
 "meridian-vista":meridianVista,
 "blackglass-signal":signalEntry,
 "blackglass-signal-vista":signalVisibleSeat,
 'rainwood':{x:305,z:3490,yaw:3.14159,pitch:-.085},
 'rainwood-falls':{x:214,z:3270,yaw:.923,pitch:.20},
 'ochre':{x:-385,z:17850,yaw:3.45575,pitch:-.085},
 'whitecrown':{x:180,z:-16640,yaw:0,pitch:-.085},
};
const entry=mode==='bridgewatch'?outpostEntry:(mode?.startsWith('survey-')?surveyEntry(mode.slice(7)):null)??expeditions[mode]??(crossing?bridgeEntry:vista?{x:-76,z:-215,yaw:Math.atan2(ford.x+76,ford.z+215),pitch:-.028}:SPAWN);
let windLift={h:0,v:0},windTarget=false;
let currentWalkY=mode==='frostglass-skiff'?8.9:mode==='nacre-boat-west'||mode==='nacre-boat-east'?8.57:mode==='saltglass-east-light'?10.3:mode==='saltglass-ferry'?8.12:mode==='highfold-ice-core'?iceBed(iceLocal(entry.x,entry.z).s):mode==='skyshard-vista'?skyLandY+3:groundAtWalk(entry.x,entry.z);
let threadTime=0,airSurvey=false,blueHour=locationOptions.get('skyTime')==='blue';
 if(!locationOptions.has('skyTime')){try{blueHour=localStorage.getItem('wildshard-blue-hour')==='on';}catch{}}

const nativeFootHeight=(x,z)=>refugeDeckFloor(skyrimeRefuge?.site,x,z,signalDeckFloor(x,z,causewayFloor(x,z,canopyFloor(x,z,skyLandingFor(x,z,threadGround(x,z,springFloor(x,z,windLiftY(x,z,iceFloorFor(x,z,cairnDeck(x,z,meridianDeck(x,z,rookeryDeckAt(x,z,quaySurface(x,z,rampY(x,z))))),currentWalkY),currentWalkY,windLift.h)),threadTime),currentWalkY)),currentWalkY),currentWalkY),currentWalkY);
const priorFootHeight=(x,z)=>nacreJettyFloor(x,z,morrowBridgeFloor(x,z,opalPierFloor(x,z,cloudBridgeFloor(x,z,fernBridgeFloor(x,z,saltglassFerryFloor(x,z,saltglassPierFloor(x,z,nativeFootHeight(x,z),currentWalkY),currentWalkY),currentWalkY)),currentWalkY),currentWalkY),currentWalkY);
const shoreFloor=(x,z)=>ridgeRestFloor(x,z,priorFootHeight(x,z),currentWalkY);
const footHeight=(x,z)=>tidalMarketFloor(x,z,frostQuayFloor(x,z,blueSpanFloor(x,z,chalkWayhouseFloor(x,z,rustFloor(x,z,shoreFloor(x,z),currentWalkY)),currentWalkY),currentWalkY),currentWalkY);
let state={...entry,y:footHeight(entry.x,entry.z),vy:0},seen=new Set(),originChanges=0,newChunks=0,gone=0,zone='',active=false,flying=false,aboard=false,swimming=false,drag,last=0,t=0;
let shadowAnchorKey=null,shadowTargetDistance=0;
const shadowVector=new T.Vector3();
function centerOuterShadow(force=false){
 if(locationOptions.get('shadows')==='legacy'||!canFollowShadow(state.x,state.z)){
  shadowTargetDistance=Math.hypot(state.x-offset.x-sun.target.position.x,state.z-offset.y-sun.target.position.z);
  return;
 }
 const target=shadowSeat(state.x,state.y,state.z);
 shadowTargetDistance=Math.hypot(state.x-target.x,state.z-target.z);
 if(!force&&target.key===shadowAnchorKey)return;
 shadowAnchorKey=target.key;shadowVector.copy(sun.position).sub(sun.target.position);
 sun.target.position.set(target.x-offset.x,target.y,target.z-offset.y);
 sun.position.copy(sun.target.position).add(shadowVector);
 renderer.shadowMap.needsUpdate=true;
}
let aerialSwaps=[],streamPeakSlice=0,maxStreamPending=0,streamFast=null,streamHero=null,streamHeroTiles=0;
function discardTerrainCell(k){
 const old=tiles.get(k);if(!old)return;
 liveWorld.remove(old.group);old.mesh.geometry.dispose();old.morrowPines?.dispose();old.morrowFerns?.dispose();old.detail?.mesh.geometry.dispose();old.forms?.mesh.geometry.dispose();old.nacreShingle?.mesh.geometry.dispose();
 old.group.traverse(o=>{if(o.isInstancedMesh)o.dispose();});tiles.delete(k);gone++;
}
function warmTerrainCell(a,aerial,fast=false){
  const group=new T.Group(),mesh=ground(a.x,a.z,a.n),budget=drawnTileBudget(a,aerial,fast);
  const sit=terrainTriangles(mesh.geometry.attributes.position,a.x,a.z,a.n);
  group.position.set(a.x*TILE,0,a.z*TILE);
  const forest=fogrootStrength((a.x+.5)*TILE,(a.z+.5)*TILE)>.04?rootedFogroot(a.x,a.z,a.n,aerial?Math.max(2,a.ring):a.ring,sit):null;
  const woodland=forest?.total>5?{total:0,root:new T.Group()}:growFrontierWoodland(a.x,a.z,a.n,a.ring,sit);
  group.add(mesh,woodland.root);if(forest)group.add(forest.root);
  const understory=!aerial&&forest?.total?forestFloor(a.x,a.z,a.n,a.ring,sit):null;
  if(understory)group.add(understory.root);
  const palms=brasswaterRadius((a.x+.5)*TILE,(a.z+.5)*TILE)>.03?buildBrasswaterPalms(a.x,a.z,a.n,a.ring,sit):null;
  if(palms?.total)group.add(palms.root);
  const morrowPines=growMorrowCanopy(a.x,a.z,a.n,budget.forestBand,sit);
  if(morrowPines)group.add(morrowPines.root);
  const detailed=budget.detailed;
  const morrowFerns=detailed?morrowFernFloor(a.x,a.z,a.n,sit,a.ring>=1):null;
  if(morrowFerns)group.add(morrowFerns.mesh);
  const maritime=blackglassRegion((a.x+.5)*TILE,(a.z+.5)*TILE);
  const saline=maritime>.52?makeSaltMeadow(a.x,a.z,a.n,a.ring,sit):null;
  if(saline)group.add(saline.root);
  const detail=detailed&&maritime<=.52?(veilGroundCell(a.x,a.z)?veinScreeChunk:coverGorgeChunk)(a.x,a.z,a.n,sit):null;
  if(detail&&(detail.tufts||detail.slabs))group.add(detail.mesh);
  const nacreShingle=detailed?growNacreShingle(a.x,a.z,a.n,sit):null;
  if(nacreShingle)group.add(nacreShingle.mesh);
  const formed=budget.formed,forms=formed?makeRegionFormations(a.x,a.z,a.n,sit):null;
  if(forms)group.add(forms.mesh);
  liveWorld.add(group);tiles.set(a.key,{group,mesh,n:a.n,detailed,detail,formed,forms,nacreShingle,morrowPines,morrowFerns,woodland,saline,forest,understory,palms,forestBand:budget.forestBand});newChunks++;
}
function finishAerialSwaps(){
 if(!aerialSwaps.length)return;
 const start=performance.now();let step=0;
 while(aerialSwaps.length&&step<3&&(step===0||performance.now()-start<6.5)){
  const {a,remove}=aerialSwaps.shift();
  if(remove&&remove!==a.key)discardTerrainCell(remove);
  if(tiles.has(a.key))discardTerrainCell(a.key);
  warmTerrainCell(a,true,streamFast);step++;
 }
 streamPeakSlice=Math.max(streamPeakSlice,step);
 if(step)renderer.shadowMap.needsUpdate=true;
}
function stream(force=false){
 const aerial=aerialSurveyBudget(airSurvey,flying,flying?state.y-rampY(state.x,state.z):0,locationOptions.get('aerial')!=='legacy');
 const cx=Math.floor(state.x/TILE),cz=Math.floor(state.z/TILE),k=cx+':'+cz,fast=graphics.state().mode==='fast';
 const hero=graphics.state().mode==='high'&&locationOptions.get('shoreLOD')!=='legacy';
 const changedProfile=streamFast!==fast||streamHero!==hero;
 if(!force&&!changedProfile&&zone===k&&aerial===airSurvey){finishAerialSwaps();return;}
 const p=windowPlan(state.x,state.z,aerial,hero);
 streamHeroTiles=p.tiles.reduce((n,a)=>n+(a.hero?1:0),0);
 const smoothFly=!force&&!changedProfile&&aerial&&airSurvey&&tiles.size===p.tiles.length&&zone!==k&&locationOptions.get('streaming')!=='burst';
 if(zone!==k){seen.delete(k);seen.add(k);originChanges++;}
 airSurvey=aerial;streamFast=fast;streamHero=hero;zone=k;offset.set(p.cx*TILE,p.cz*TILE);
 if(seen.size>1024)seen.delete(seen.keys().next().value);
 liveWorld.position.set(-offset.x,0,-offset.y);
 const range=Math.hypot(state.x-signal.x,state.z-signal.z);
 if(range<2700&&!blackglassSignal){
  blackglassSignal=buildBlackglassSignal();
  liveWorld.add(blackglassSignal.root);
 }
 if(blackglassSignal)blackglassSignal.root.visible=range<2700;
 const dockRange=Math.hypot(state.x-quay.x,state.z-quay.z),cairnRange=Math.hypot(state.x-cairnPort.x,state.z-cairnPort.z);
 if(cairnRange<1700&&!cairnWatch){cairnWatch=makeCairnWatch();liveWorld.add(cairnWatch.root);}
 if(cairnWatch)cairnWatch.root.visible=cairnRange<1700;
 if(dockRange<1900&&!skiff){
  pier=makeBlackglassPier();skiff=makeBlackglassSkiff();
  liveWorld.add(pier,skiff.root);
 }
 if(pier){pier.visible=dockRange<1900;skiff.root.visible=(aboard&&!saltglassAfloat&&!opalPuntAfloat&&!nacreSkiffAfloat&&!frostSkiffAfloat)||(dockedAtCairn?cairnRange<1720:dockRange<1700);}
 const undervine=fogrootStrength(state.x,state.z);
 const oasis=brasswaterRadius(state.x,state.z);
 if(oasis>.06&&!oryxHerd){oryxHerd=buildBrasswaterHerd();liveWorld.add(oryxHerd.root);}
 if(oryxHerd)oryxHerd.root.visible=oasis>.03;
 const nearAnimal=airSurvey?null:nearestMigration(state.x,state.z);
 if(migration&&migration.site.id!==nearAnimal?.id){liveWorld.remove(migration.root);migration.dispose();migration=null;}
 if(!migration&&nearAnimal){migration=buildMigrationHerd(nearAnimal);liveWorld.add(migration.root);}
 const nearExchange=nearestMarket(state.x,state.z);
 if(marketExchange&&marketExchange.site.id!==nearExchange?.id){
  liveWorld.remove(marketExchange.root);marketExchange.root.traverse(x=>x.geometry?.dispose());marketExchange=null;
  if(roadMarkers){liveWorld.remove(roadMarkers.root);roadMarkers.dispose();roadMarkers=null;}
  if(packTrain){liveWorld.remove(packTrain.root);packTrain.dispose();packTrain=null;}
  if(marketBotany){liveWorld.remove(marketBotany.root);marketBotany.dispose();marketBotany=null;}
  if(russetCliffTrail){liveWorld.remove(russetCliffTrail.root);russetCliffTrail.dispose();russetCliffTrail=null;}
  if(russetSurveyCourt){liveWorld.remove(russetSurveyCourt.root);russetSurveyCourt.dispose();russetSurveyCourt=null;}
  setCliffPath(null);
  setMarketRoad(null);
 }
 if(!marketExchange&&nearExchange){
  marketExchange=buildMarketExchange(nearExchange,locationOptions.get("setts")==="legacy",locationOptions.get("roof")==="legacy",locationOptions.get("settsWear")==="legacy");liveWorld.add(marketExchange.root);
  const road=marketRoad(nearExchange);if(road){roadMarkers=buildRoadMarkers(road);liveWorld.add(roadMarkers.root);}
  setMarketRoad(road);
  if(nearExchange.id==='market:11:7'){
   const p=solveRussetCliff(nearExchange);
   if(p){
    russetCliffTrail=placeCliffPath(p);liveWorld.add(russetCliffTrail.root);setCliffPath(russetCliffTrail.raster);
    russetSurveyCourt=buildRussetSurveyCourt(russetCourtSite(p,nearExchange));liveWorld.add(russetSurveyCourt.root);
   }
  }
  if(locationOptions.get("scrub")!=="legacy"){marketBotany=buildExchangeBotany(nearExchange,road);liveWorld.add(marketBotany.root);}
  if(road){packTrain=makePackTrain(nearExchange,road);liveWorld.add(packTrain.root);}
 }
 const nearCauseway=Math.hypot(state.x-73900,state.z-108870)<1130;
 if(nearCauseway&&!stillreedBank){const q=stillreedBankRoute();if(q){stillreedBank=makeStillreedBankRoute(q);liveWorld.add(stillreedBank.root);}}
 if(nearCauseway&&stillreedBank)setCliffPath(stillreedBank.raster);
 if(!nearCauseway&&stillreedBank){liveWorld.remove(stillreedBank.root);stillreedBank.dispose();stillreedBank=null;setCliffPath(null);}
 if(nearCauseway&&!stillreedCauseway){stillreedCauseway=buildStillreedCauseway();liveWorld.add(stillreedCauseway.root);}
 if(!nearCauseway&&stillreedCauseway){liveWorld.remove(stillreedCauseway.root);stillreedCauseway.dispose();stillreedCauseway=null;}
 if(nearCauseway&&!stillreedSignalTower){stillreedSignalTower=buildStillreedSignalTower();liveWorld.add(stillreedSignalTower.root);}
 if(!nearCauseway&&stillreedSignalTower){liveWorld.remove(stillreedSignalTower.root);stillreedSignalTower.dispose();stillreedSignalTower=null;}
 const nearPrisms=Math.hypot(state.x-33325,state.z+62960)<1240&&locationOptions.get('cinderPrisms')!=='legacy';
 if(nearPrisms&&!cinderPrisms){cinderPrisms=buildCinderPrisms(locationOptions.get('rockCreases')!=='legacy');liveWorld.add(cinderPrisms.root);}
 if(!nearPrisms&&cinderPrisms){liveWorld.remove(cinderPrisms.root);cinderPrisms.dispose();cinderPrisms=null;}
 const cinderTrailRegion=Math.hypot(state.x-33325,state.z+62840)<1090;
 if(cinderTrailRegion&&!cinderTrail){const t=findCinderRimTrail();if(t){cinderTrail=buildCinderTrail(t);liveWorld.add(cinderTrail.root);}}
 if(cinderTrailRegion&&cinderTrail)setCliffPath(cinderTrail.raster);
 if(cinderTrailRegion&&cinderTrail&&!cinderFaultArch&&locationOptions.get('cinderArch')!=='legacy'){
  cinderFaultArch=buildCinderFaultArch(cinderTrail.trail,locationOptions.get('rockCreases')!=='legacy');liveWorld.add(cinderFaultArch.root);}
 if(!cinderTrailRegion&&cinderFaultArch){liveWorld.remove(cinderFaultArch.root);cinderFaultArch.dispose();cinderFaultArch=null;}
 if(!cinderTrailRegion&&cinderTrail){liveWorld.remove(cinderTrail.root);cinderTrail.dispose();cinderTrail=null;setCliffPath(null);}
 const showVapour=cinderTrailRegion&&locationOptions.get('cinderVapour')!=='legacy';
 if(showVapour&&!cinderVapour){cinderVapour=buildCinderVapour();liveWorld.add(cinderVapour.root);}
 if(!showVapour&&cinderVapour){liveWorld.remove(cinderVapour.root);cinderVapour.dispose();cinderVapour=null;}
 const nearIce=Math.hypot(state.x+37734,state.z+50131)<1200&&locationOptions.get('skyrimeSeracs')!=='legacy';
 if(nearIce&&!skyrimeSeracs){skyrimeSeracs=buildSkyrimeSeracs(locationOptions.get('rockCreases')!=='legacy');liveWorld.add(skyrimeSeracs.root);}
 if(!nearIce&&skyrimeSeracs){liveWorld.remove(skyrimeSeracs.root);skyrimeSeracs.dispose();skyrimeSeracs=null;}
 const inIceTrail=Math.hypot(state.x+38020,state.z+50017)<1270;
 if(inIceTrail&&!skyrimeTrail){const t=planSkyrimeMoraine();if(t){skyrimeTrail=makeSkyrimeTrail(t);liveWorld.add(skyrimeTrail.root);}}
 if(skyrimeTrail&&inIceTrail)setCliffPath(skyrimeTrail.raster);
 if(skyrimeTrail&&!inIceTrail){liveWorld.remove(skyrimeTrail.root);skyrimeTrail.dispose();skyrimeTrail=null;setCliffPath(null);}
 const showSnowFirs=inIceTrail&&locationOptions.get('skyrimeFirs')!=='legacy';
 if(showSnowFirs&&!skyrimeFirGrove){skyrimeFirGrove=makeSkyrimeFirGrove();liveWorld.add(skyrimeFirGrove.root);}
 if(!showSnowFirs&&skyrimeFirGrove){liveWorld.remove(skyrimeFirGrove.root);skyrimeFirGrove.dispose();skyrimeFirGrove=null;}
 if(inIceTrail&&!skyrimeRefuge){const r=getSkyrimeRefuge();if(r){skyrimeRefuge=buildSkyrimeRefuge(r);liveWorld.add(skyrimeRefuge.root);}}
 if(!inIceTrail&&skyrimeRefuge){liveWorld.remove(skyrimeRefuge.root);skyrimeRefuge.dispose();skyrimeRefuge=null;}
 const snowNear=skyrimeStrength(state.x,state.z)>.40&&locationOptions.get('skyrimeFlurries')!=='legacy';
 if(snowNear&&!skyrimeFlurries){skyrimeFlurries=buildSkyrimeWindFlurries();liveWorld.add(skyrimeFlurries.root);}
 if(!snowNear&&skyrimeFlurries){liveWorld.remove(skyrimeFlurries.root);skyrimeFlurries.dispose();skyrimeFlurries=null;}
 const byIvoryObservatory=Math.hypot(state.x-observatory.x,state.z-observatory.z)<980;
 if(byIvoryObservatory&&!ivoryObservatory){ivoryObservatory=buildIvoryObservatory();liveWorld.add(ivoryObservatory.root);}
 if(!byIvoryObservatory&&ivoryObservatory){liveWorld.remove(ivoryObservatory.root);ivoryObservatory.dispose();ivoryObservatory=null;}
 const groveRange=Math.hypot(state.x-SALTGLASS.x,state.z-SALTGLASS.z)<3170;
 if(groveRange&&!saltglassMangrove){saltglassMangrove=buildSaltglassMangroves();liveWorld.add(saltglassMangrove.root);}
 if(!groveRange&&saltglassMangrove){liveWorld.remove(saltglassMangrove.root);saltglassMangrove.dispose();saltglassMangrove=null;}
 const palmVisible=Math.hypot(state.x-SALTGLASS.x,state.z-SALTGLASS.z)<2200;
 if(palmVisible&&!saltglassDunePalms){saltglassDunePalms=buildSaltglassDunePalms();liveWorld.add(saltglassDunePalms.root);}
 if(!palmVisible&&saltglassDunePalms){liveWorld.remove(saltglassDunePalms.root);saltglassDunePalms.dispose();saltglassDunePalms=null;}
 const beaconClose=Math.hypot(state.x-saltglassBeacon.x,state.z-saltglassBeacon.z)<1800;
 if(beaconClose&&!eastSpitBeacon){eastSpitBeacon=buildSaltglassEastBeacon();liveWorld.add(eastSpitBeacon.root);}
 if(!beaconClose&&eastSpitBeacon){liveWorld.remove(eastSpitBeacon.root);eastSpitBeacon.dispose();eastSpitBeacon=null;}
 const fernNear=Math.hypot(state.x-FERNREACH.x,state.z-FERNREACH.z)<3460;
 if(fernNear&&!fernreachStonebridge){fernreachStonebridge=buildFernreachStonebridge();liveWorld.add(fernreachStonebridge.root);}
 if(!fernNear&&fernreachStonebridge){liveWorld.remove(fernreachStonebridge.root);fernreachStonebridge.dispose();fernreachStonebridge=null;}
 if(fernNear&&!fernreachCedarBanks){fernreachCedarBanks=buildFernreachCedarBanks();liveWorld.add(fernreachCedarBanks.root);}
 if(!fernNear&&fernreachCedarBanks){liveWorld.remove(fernreachCedarBanks.root);fernreachCedarBanks.dispose();fernreachCedarBanks=null;}
 const coilVisible=Math.hypot(state.x-GLASSCOIL.x,state.z-GLASSCOIL.z)<2980;
 if(coilVisible&&!glassCoilOrganCliffs){glassCoilOrganCliffs=buildGlassCoilOrganCliffs();liveWorld.add(glassCoilOrganCliffs.root);}
 if(!coilVisible&&glassCoilOrganCliffs){liveWorld.remove(glassCoilOrganCliffs.root);glassCoilOrganCliffs.dispose();glassCoilOrganCliffs=null;}
 const reedBankNear=glassReedBankNear(state.x,state.z);
 if(reedBankNear&&!glassReedBanks){glassReedBanks=buildGlassReedBanks();liveWorld.add(glassReedBanks.root);}
 if(!reedBankNear&&glassReedBanks){liveWorld.remove(glassReedBanks.root);glassReedBanks.dispose();glassReedBanks=null;}
 const cloudPostClose=cloudPostRoadNear(state.x,state.z);
 if(cloudPostClose&&!cloudPostRoad){cloudPostRoad=buildCloudPostRoad();liveWorld.add(cloudPostRoad.root);}
 if(!cloudPostClose&&cloudPostRoad){liveWorld.remove(cloudPostRoad.root);cloudPostRoad.dispose();cloudPostRoad=null;}
 const cloudMillClose=cloudMillNear(state.x,state.z);
 if(cloudMillClose&&!cloudMill){cloudMill=buildCloudMill(journeyLog.state().completed.includes('cloudroot-mill-open'));liveWorld.add(cloudMill.root);}
 if(!cloudMillClose&&cloudMill){liveWorld.remove(cloudMill.root);cloudMill.dispose();cloudMill=null;}
 const rockClose=morrowTrailRockNear(state.x,state.z);
 if(rockClose&&!morrowTrailRocks){morrowTrailRocks=buildMorrowTrailRocks();liveWorld.add(morrowTrailRocks.root);}
 if(!rockClose&&morrowTrailRocks){liveWorld.remove(morrowTrailRocks.root);morrowTrailRocks.dispose();morrowTrailRocks=null;}
 const frostSkiffClose=frostSkiffNear(state.x,state.z);
 if(!frostSkiff&&frostSkiffClose){frostSkiff=buildFrostglassSkiff();liveWorld.add(frostSkiff.root);}
 if(frostSkiff&&!frostSkiffClose&&!frostSkiffAfloat){liveWorld.remove(frostSkiff.root);frostSkiff.dispose();frostSkiff=null;}
 const ridgeCascadeClose=ridgeCascadeNear(state.x,state.z);
 if(ridgeCascadeClose&&!ridgeCascade){ridgeCascade=buildRidgeCascade(water.material.uniforms.clock);liveWorld.add(ridgeCascade.root);}
 if(!ridgeCascadeClose&&ridgeCascade){liveWorld.remove(ridgeCascade.root);ridgeCascade.dispose();ridgeCascade=null;}
 const harborNetRacksClose=harborNetRacksNear(state.x,state.z);
 if(harborNetRacksClose&&!harborNetRacks){harborNetRacks=buildHarborNetRacks();liveWorld.add(harborNetRacks.root);}
 if(!harborNetRacksClose&&harborNetRacks){liveWorld.remove(harborNetRacks.root);harborNetRacks.dispose();harborNetRacks=null;}
 const seawallsClose=harborSeawallsNear(state.x,state.z);
 if(seawallsClose&&!harborSeawalls){harborSeawalls=buildHarborSeawalls();liveWorld.add(harborSeawalls.root);}
 if(!seawallsClose&&harborSeawalls){liveWorld.remove(harborSeawalls.root);harborSeawalls.dispose();harborSeawalls=null;}
 const harborClothClose=harborWindClothNear(state.x,state.z);
 if(harborClothClose&&!harborWindCloth){harborWindCloth=buildHarborWindCloth(water.material.uniforms.clock);liveWorld.add(harborWindCloth.root);}
 if(!harborClothClose&&harborWindCloth){liveWorld.remove(harborWindCloth.root);harborWindCloth.dispose();harborWindCloth=null;}
 const harborLoadingClose=harborLoadingNear(state.x,state.z);
 if(harborLoadingClose&&!harborLoading){harborLoading=buildHarborLoading();liveWorld.add(harborLoading.root);}
 if(!harborLoadingClose&&harborLoading){liveWorld.remove(harborLoading.root);harborLoading.dispose();harborLoading=null;}
 const galleryClose=lowerHarborGalleryNear(state.x,state.z);
 if(galleryClose&&!lowerHarborGallery){lowerHarborGallery=buildLowerHarborGallery();liveWorld.add(lowerHarborGallery.root);}
 if(!galleryClose&&lowerHarborGallery){liveWorld.remove(lowerHarborGallery.root);lowerHarborGallery.dispose();lowerHarborGallery=null;}
 const lowerHarborClose=lowerHarborNear(state.x,state.z);
 if(lowerHarborClose&&!lowerHarbor){lowerHarbor=buildLowerHarborBlock(water.material.uniforms.clock);liveWorld.add(lowerHarbor.root);}
 if(!lowerHarborClose&&lowerHarbor){liveWorld.remove(lowerHarbor.root);lowerHarbor.dispose();lowerHarbor=null;}
 const hinterlandClose=hinterlandCedarsNear(state.x,state.z);
 if(hinterlandClose&&!hinterlandCedars){hinterlandCedars=buildHinterlandCedars();liveWorld.add(hinterlandCedars.root);}
 if(!hinterlandClose&&hinterlandCedars){liveWorld.remove(hinterlandCedars.root);hinterlandCedars.dispose();hinterlandCedars=null;}
 const needleClimbClose=needleClimbNear(state.x,state.z);
 if(needleClimbClose&&!needleClimb){needleClimb=buildNeedleClimb();liveWorld.add(needleClimb.root);}
 if(!needleClimbClose&&needleClimb){liveWorld.remove(needleClimb.root);needleClimb.dispose();needleClimb=null;}
 const needleArrivalClose=needleLandingNear(state.x,state.z);
 if(needleArrivalClose&&!needleLanding){needleLanding=buildNeedleLanding();liveWorld.add(needleLanding.root);}
 if(!needleArrivalClose&&needleLanding){liveWorld.remove(needleLanding.root);needleLanding.dispose();needleLanding=null;}
 const scrubClose=clifftopScrubNear(state.x,state.z);
 if(scrubClose&&!clifftopScrub){clifftopScrub=buildClifftopScrub();liveWorld.add(clifftopScrub.root);}
 if(!scrubClose&&clifftopScrub){liveWorld.remove(clifftopScrub.root);clifftopScrub.dispose();clifftopScrub=null;}
 const chartCourtClose=chartCourtNear(state.x,state.z);
 if(chartCourtClose&&!chartCourt){chartCourt=buildChartCourt();liveWorld.add(chartCourt.root);}
 if(!chartCourtClose&&chartCourt){liveWorld.remove(chartCourt.root);chartCourt.dispose();chartCourt=null;}
 const quinceCourtsClose=quinceCourtsNear(state.x,state.z);
 if(quinceCourtsClose&&!quinceCourts){quinceCourts=buildQuinceCourts();liveWorld.add(quinceCourts.root);}
 if(!quinceCourtsClose&&quinceCourts){liveWorld.remove(quinceCourts.root);quinceCourts.dispose();quinceCourts=null;}
 const chartRelayClose=chartRelayNear(state.x,state.z);
 if(chartRelayClose&&!chartRelay){chartRelay=buildChartRelay();liveWorld.add(chartRelay.root);}
 if(!chartRelayClose&&chartRelay){liveWorld.remove(chartRelay.root);chartRelay.dispose();chartRelay=null;}
 const sailmakersStreetClose=sailmakersStreetNear(state.x,state.z);
 if(sailmakersStreetClose&&!sailmakersStreet){sailmakersStreet=buildSailmakersStreet();liveWorld.add(sailmakersStreet.root);}
 if(!sailmakersStreetClose&&sailmakersStreet){liveWorld.remove(sailmakersStreet.root);sailmakersStreet.dispose();sailmakersStreet=null;}
 const sailmakersClose=sailmakersNear(state.x,state.z);
 if(sailmakersClose&&!sailmakersRow){sailmakersRow=buildSailmakersRow();liveWorld.add(sailmakersRow.root);}
 if(!sailmakersClose&&sailmakersRow){liveWorld.remove(sailmakersRow.root);sailmakersRow.dispose();sailmakersRow=null;}
 const overlookClose=coldwaterOverlookNear(state.x,state.z);
 if(overlookClose&&!coldwaterOverlook){coldwaterOverlook=buildColdwaterOverlook();liveWorld.add(coldwaterOverlook.root);}
 if(!overlookClose&&coldwaterOverlook){liveWorld.remove(coldwaterOverlook.root);coldwaterOverlook.dispose();coldwaterOverlook=null;}
 const hillsideClose=hillsideNear(state.x,state.z);
 if(hillsideClose&&!coldwaterHillside){coldwaterHillside=buildColdwaterHillside();liveWorld.add(coldwaterHillside.root);}
 if(!hillsideClose&&coldwaterHillside){liveWorld.remove(coldwaterHillside.root);coldwaterHillside.dispose();coldwaterHillside=null;}
 const settsClose=thresholdSettsNear(state.x,state.z);
 if(settsClose&&!coldwaterThresholdSetts){coldwaterThresholdSetts=buildThresholdSetts();liveWorld.add(coldwaterThresholdSetts.root);}
 if(!settsClose&&coldwaterThresholdSetts){liveWorld.remove(coldwaterThresholdSetts.root);coldwaterThresholdSetts.dispose();coldwaterThresholdSetts=null;}
 const thresholdClose=coldwaterThresholdNear(state.x,state.z);
 if(thresholdClose&&!coldwaterThreshold){coldwaterThreshold=buildColdwaterThreshold();liveWorld.add(coldwaterThreshold.root);}
 if(!thresholdClose&&coldwaterThreshold){liveWorld.remove(coldwaterThreshold.root);coldwaterThreshold.dispose();coldwaterThreshold=null;}
 const shingleClose=coldwaterShingleNear(state.x,state.z);
 if(shingleClose&&!coldwaterShingle){coldwaterShingle=buildColdwaterShingle();liveWorld.add(coldwaterShingle.root);}
 if(!shingleClose&&coldwaterShingle){liveWorld.remove(coldwaterShingle.root);coldwaterShingle.dispose();coldwaterShingle=null;}
 const cedarsClose=cedarBankNear(state.x,state.z);
 if(cedarsClose&&!coldwaterCedars){coldwaterCedars=buildColdwaterCedars();liveWorld.add(coldwaterCedars.root);}
 if(!cedarsClose&&coldwaterCedars){liveWorld.remove(coldwaterCedars.root);coldwaterCedars.dispose();coldwaterCedars=null;}
 const frostArchClose=lanternArchNear(state.x,state.z);
 if(frostArchClose&&!frostglassLanternArch){frostglassLanternArch=buildFrostglassLanternArch();liveWorld.add(frostglassLanternArch.root);}
 if(!frostArchClose&&frostglassLanternArch){liveWorld.remove(frostglassLanternArch.root);frostglassLanternArch.dispose();frostglassLanternArch=null;}
 const tidalMarketClose=tidalMarketNear(state.x,state.z);
 if(tidalMarketClose&&!coldwaterTidalMarket){coldwaterTidalMarket=buildTidalMarket();liveWorld.add(coldwaterTidalMarket.root);}
 if(!tidalMarketClose&&coldwaterTidalMarket){liveWorld.remove(coldwaterTidalMarket.root);coldwaterTidalMarket.dispose();coldwaterTidalMarket=null;}
 const lockhouseClose=lockhouseNear(state.x,state.z);
 if(lockhouseClose&&!coldwaterLockhouse){coldwaterLockhouse=buildColdwaterLockhouse();liveWorld.add(coldwaterLockhouse.root);}
 if(!lockhouseClose&&coldwaterLockhouse){liveWorld.remove(coldwaterLockhouse.root);coldwaterLockhouse.dispose();coldwaterLockhouse=null;}
 const headlandsClose=coldwaterHeadlandsNear(state.x,state.z);
 if(headlandsClose&&!coldwaterHeadlands){coldwaterHeadlands=buildColdwaterHeadlands();liveWorld.add(coldwaterHeadlands.root);}
 if(!headlandsClose&&coldwaterHeadlands){liveWorld.remove(coldwaterHeadlands.root);coldwaterHeadlands.dispose();coldwaterHeadlands=null;}
 const frostQuaysClose=frostQuayNear(state.x,state.z);
 if(frostQuaysClose&&!frostQuays){frostQuays=buildFrostQuays();liveWorld.add(frostQuays.root);}
 if(!frostQuaysClose&&frostQuays){liveWorld.remove(frostQuays.root);frostQuays.dispose();frostQuays=null;}
 const faultspanClose=blueSpanNear(state.x,state.z);
 if(faultspanClose&&!blueFaultspan){blueFaultspan=buildBlueFaultspan();liveWorld.add(blueFaultspan.root);}
 if(!faultspanClose&&blueFaultspan){liveWorld.remove(blueFaultspan.root);blueFaultspan.dispose();blueFaultspan=null;}
 const pineBand=thunderPineBand(state.x,state.z);
 if(thunderPines&&thunderPines.band!==pineBand){liveWorld.remove(thunderPines.root);thunderPines.dispose();thunderPines=null;}
 if(pineBand!==null&&!thunderPines){thunderPines=buildThunderPines(pineBand);liveWorld.add(thunderPines.root);}
 const wayhouseNearby=chalkWayhouseNear(state.x,state.z);
 if(wayhouseNearby&&!chalkWayhouse){chalkWayhouse=buildChalkWayhouse();liveWorld.add(chalkWayhouse.root);}
 if(!wayhouseNearby&&chalkWayhouse){liveWorld.remove(chalkWayhouse.root);chalkWayhouse.dispose();chalkWayhouse=null;}
 const gypsumBand=gypsumScrubBand(state.x,state.z);
 if(gypsumScrub&&gypsumScrub.band!==gypsumBand){liveWorld.remove(gypsumScrub.root);gypsumScrub.dispose();gypsumScrub=null;}
 if(gypsumBand!==null&&!gypsumScrub){gypsumScrub=buildGypsumScrub(gypsumBand);liveWorld.add(gypsumScrub.root);}
 const windowNear=chalkWindowNear(state.x,state.z);
 if(windowNear&&!chalkWindow){chalkWindow=buildChalkWindow();liveWorld.add(chalkWindow.root);}
 if(chalkWindow&&!windowNear){liveWorld.remove(chalkWindow.root);chalkWindow.dispose();chalkWindow=null;}
 const quarryWorks=emberHoistNear(state.x,state.z);
 if(quarryWorks&&!emberHoist){emberHoist=buildEmberHoist();liveWorld.add(emberHoist.root);}
 if(emberHoist&&!quarryWorks){liveWorld.remove(emberHoist.root);emberHoist.dispose();emberHoist=null;}
 const talusClose=emberTalusNear(state.x,state.z);
 if(talusClose&&!emberTalus){emberTalus=buildEmberTalus();liveWorld.add(emberTalus.root);}
 if(emberTalus&&!talusClose){liveWorld.remove(emberTalus.root);emberTalus.dispose();emberTalus=null;}
 const rustClose=rustNear(state.x,state.z);
 if(rustClose&&!emberRustspan){emberRustspan=buildEmberRustspan();liveWorld.add(emberRustspan.root);}
 if(emberRustspan&&!rustClose){liveWorld.remove(emberRustspan.root);emberRustspan.dispose();emberRustspan=null;}
 const gauged=gaugeNear(state.x,state.z);
 if(gauged&&!emberGauge){emberGauge=buildEmberSluiceGauge();emberGauge.record(journeyLog.state().completed.includes(EMBER_GAUGE_RECORDED));liveWorld.add(emberGauge.root);}
 if(emberGauge&&!gauged){liveWorld.remove(emberGauge.root);emberGauge.dispose();emberGauge=null;}
 const bankLifeClose=emberBankLifeNear(state.x,state.z);
 if(bankLifeClose&&!emberBankLife){emberBankLife=buildEmberBraidBankLife();liveWorld.add(emberBankLife.root);}
 if(emberBankLife&&!bankLifeClose){liveWorld.remove(emberBankLife.root);emberBankLife.dispose();emberBankLife=null;}
 const fisheryClose=staveFisheryNear(state.x,state.z);
 if(fisheryClose&&!staveFishery){staveFishery=buildStaveFishery();liveWorld.add(staveFishery.root);}
 if(staveFishery&&!fisheryClose){liveWorld.remove(staveFishery.root);staveFishery.dispose();staveFishery=null;}
 const staveClose=staveStrataNear(state.x,state.z);
 if(staveClose&&!staveStrata){staveStrata=buildStaveStrata();liveWorld.add(staveStrata.root);}
 if(staveStrata&&!staveClose){liveWorld.remove(staveStrata.root);staveStrata.dispose();staveStrata=null;}
 const ridgeShelter=ridgeRestNear(state.x,state.z);
 if(ridgeShelter&&!ridgeRest){ridgeRest=buildRidgeRest();liveWorld.add(ridgeRest.root);}
 if(!ridgeShelter&&ridgeRest){liveWorld.remove(ridgeRest.root);ridgeRest.dispose();ridgeRest=null;}
 const trailClose=headwaterTrailNear(state.x,state.z);
 if(trailClose&&!headwaterTrail){headwaterTrail=buildHeadwaterTrail();liveWorld.add(headwaterTrail.root);}
 if(!trailClose&&headwaterTrail){liveWorld.remove(headwaterTrail.root);headwaterTrail.dispose();headwaterTrail=null;}
 const gaugeClose=tarnSurveyorNear(state.x,state.z);
 if(gaugeClose&&!tarnSurveyor){tarnSurveyor=buildTarnSurveyor(journeyLog.state().completed.includes('greyglass-water-survey-recorded'));liveWorld.add(tarnSurveyor.root);}
 if(!gaugeClose&&tarnSurveyor){liveWorld.remove(tarnSurveyor.root);tarnSurveyor.dispose();tarnSurveyor=null;}
 const tarnClose=morrowTarnNear(state.x,state.z);
 if(tarnClose&&!morrowTarn){morrowTarn=buildMorrowTarn();liveWorld.add(morrowTarn.root);}
 if(!tarnClose&&morrowTarn){liveWorld.remove(morrowTarn.root);morrowTarn.dispose();morrowTarn=null;}
 const shelfClose=fallbankNear(state.x,state.z);
 if(shelfClose&&!fallbank){fallbank=buildFallbank();liveWorld.add(fallbank.root);}
 if(!shelfClose&&fallbank){liveWorld.remove(fallbank.root);fallbank.dispose();fallbank=null;}
 const mistClose=morrowMistNear(state.x,state.z);
 if(mistClose&&!morrowMist){morrowMist=buildMorrowMist();liveWorld.add(morrowMist.root);}
 if(!mistClose&&morrowMist){liveWorld.remove(morrowMist.root);morrowMist.dispose();morrowMist=null;}
 const fallsClose=morrowFallsNear(state.x,state.z);
 if(fallsClose&&!morrowFalls){morrowFalls=buildFeatherFalls();liveWorld.add(morrowFalls.root);}
 if(!fallsClose&&morrowFalls){liveWorld.remove(morrowFalls.root);morrowFalls.dispose();morrowFalls=null;}
 const bridgeClose=morrowBridgeNear(state.x,state.z);
 if(bridgeClose&&!morrowBridge){morrowBridge=buildMorrowBridge();liveWorld.add(morrowBridge.root);}
 if(!bridgeClose&&morrowBridge){liveWorld.remove(morrowBridge.root);morrowBridge.dispose();morrowBridge=null;}
 const gannetsClose=nacreGannetNear(state.x,state.z);
 if(gannetsClose&&!nacreGannets){nacreGannets=buildNacreGannets();liveWorld.add(nacreGannets.root);}
 if(!gannetsClose&&nacreGannets){liveWorld.remove(nacreGannets.root);nacreGannets.dispose();nacreGannets=null;}
 const harpNear=nacreHarpNear(state.x,state.z);
 if(harpNear&&!nacreOuterHarp){nacreOuterHarp=buildNacreOuterHarp();liveWorld.add(nacreOuterHarp.root);}
 if(!harpNear&&nacreOuterHarp){liveWorld.remove(nacreOuterHarp.root);nacreOuterHarp.dispose();nacreOuterHarp=null;}
 const fairwayClose=nacreFairwayNear(state.x,state.z);
 if(fairwayClose&&!nacreFairwayBuoys){nacreFairwayBuoys=buildNacreFairwayBuoys();liveWorld.add(nacreFairwayBuoys.root);}
 if(!fairwayClose&&nacreFairwayBuoys){liveWorld.remove(nacreFairwayBuoys.root);nacreFairwayBuoys.dispose();nacreFairwayBuoys=null;}
 const nacreSkiffClose=nacreSkiffNear(state.x,state.z);
 if(nacreSkiffClose&&!nacreCoastSkiff){nacreCoastSkiff=makeBlackglassSkiff();nacreCoastSkiff.root.name='Nacre coastal spritsail';liveWorld.add(nacreCoastSkiff.root);}
 if(nacreCoastSkiff)nacreCoastSkiff.root.visible=nacreSkiffClose||nacreSkiffAfloat;
 const landing=landingJettyFor(state.x,state.z,485);
 if(nacreLanding&&nacreLanding.receipt.id!==landing?.id){liveWorld.remove(nacreLanding.root);nacreLanding.dispose();nacreLanding=null;}
 if(landing&&!nacreLanding){nacreLanding=buildNacreLandingJetty(landing);liveWorld.add(nacreLanding.root);}
 const travellersClose=nacreTravellersNear(state.x,state.z);
 if(travellersClose&&!nacreRoadTravellers){nacreRoadTravellers=buildNacreRoadTravellers();liveWorld.add(nacreRoadTravellers.root);}
 if(!travellersClose&&nacreRoadTravellers){liveWorld.remove(nacreRoadTravellers.root);nacreRoadTravellers.dispose();nacreRoadTravellers=null;}
 const saltMarketClose=nacreSaltMarketNear(state.x,state.z);
 if(saltMarketClose&&!nacreSaltMarket){nacreSaltMarket=buildNacreSaltMarket(journeyLog.state().completed.includes('nacre-salt-ledger-recorded'));liveWorld.add(nacreSaltMarket.root);}
 if(!saltMarketClose&&nacreSaltMarket){liveWorld.remove(nacreSaltMarket.root);nacreSaltMarket.dispose();nacreSaltMarket=null;}
 const lanternClose=nacreLanternNear(state.x,state.z);
 if(lanternClose&&!nacreLantern){nacreLantern=buildNacreLantern(journeyLog.state().completed.includes('nacre-pearl-lantern-lit'));liveWorld.add(nacreLantern.root);}
 if(!lanternClose&&nacreLantern){liveWorld.remove(nacreLantern.root);nacreLantern.dispose();nacreLantern=null;}
 const grottoClose=grottoNear(state.x,state.z);
 if(grottoClose&&!nacreGrotto){nacreGrotto=buildPearlGrotto();liveWorld.add(nacreGrotto.root);}
 if(!grottoClose&&nacreGrotto){liveWorld.remove(nacreGrotto.root);nacreGrotto.dispose();nacreGrotto=null;}
 const climbClose=veilClimbNear(state.x,state.z);
 if(climbClose&&!veilClimb){veilClimb=buildVeilClimb();liveWorld.add(veilClimb.root);}
 if(!climbClose&&veilClimb){liveWorld.remove(veilClimb.root);veilClimb.dispose();veilClimb=null;}
 const archClose=veilArchNear(state.x,state.z);
 if(archClose&&!veilArch){veilArch=buildVeilArch();liveWorld.add(veilArch.root);}
 if(!archClose&&veilArch){liveWorld.remove(veilArch.root);veilArch.dispose();veilArch=null;}
 const ibisClose=opalIbisesNear(state.x,state.z);
 if(ibisClose&&!opalIbises){opalIbises=buildOpalIbises();liveWorld.add(opalIbises.root);}
 if(!ibisClose&&opalIbises){liveWorld.remove(opalIbises.root);opalIbises.dispose();opalIbises=null;}
 const reedBedsClose=opalReedsNear(state.x,state.z);
 if(reedBedsClose&&!opalReedBeds){opalReedBeds=buildOpalReeds();liveWorld.add(opalReedBeds.root);}
 if(!reedBedsClose&&opalReedBeds){liveWorld.remove(opalReedBeds.root);opalReedBeds.dispose();opalReedBeds=null;}
 const puntClose=opalPuntNear(state.x,state.z);
 if(puntClose&&!opalPunt){opalPunt=buildOpalPunt();liveWorld.add(opalPunt.root);}
 if(!puntClose&&!opalPuntAfloat&&opalPunt){liveWorld.remove(opalPunt.root);opalPunt.dispose();opalPunt=null;}
 const reedPierClose=opalPierNear(state.x,state.z);
 if(reedPierClose&&!opalPier){opalPier=buildOpalPier();liveWorld.add(opalPier.root);}
 if(!reedPierClose&&opalPier){liveWorld.remove(opalPier.root);opalPier.dispose();opalPier=null;}
 const cypressShore=opalCypressNear(state.x,state.z);
 if(cypressShore&&!opalCypress){opalCypress=buildOpalCypress();liveWorld.add(opalCypress.root);}
 if(!cypressShore&&opalCypress){liveWorld.remove(opalCypress.root);opalCypress.dispose();opalCypress=null;}
 const gaugesClose=opalGaugesNear(state.x,state.z);
 if(gaugesClose&&!opalGauges){opalGauges=buildOpalGauges(journeyLog.state().completed.filter(id=>opalGaugeSites.some(q=>q.id===id)));liveWorld.add(opalGauges.root);}
 if(!gaugesClose&&opalGauges){liveWorld.remove(opalGauges.root);opalGauges.dispose();opalGauges=null;}
 const spillClose=opalSpillwaysNear(state.x,state.z);
 if(spillClose&&!opalSpillways){opalSpillways=buildOpalSpillways();liveWorld.add(opalSpillways.root);}
 if(!spillClose&&opalSpillways){liveWorld.remove(opalSpillways.root);opalSpillways.dispose();opalSpillways=null;}
 const rimPathNearby=opalRimNear(state.x,state.z);
 if(rimPathNearby&&!opalRimPath){opalRimPath=buildOpalRimPath();liveWorld.add(opalRimPath.root);}
 if(!rimPathNearby&&opalRimPath){liveWorld.remove(opalRimPath.root);opalRimPath.dispose();opalRimPath=null;}
 const sinterClose=opalSinterNear(state.x,state.z);
 if(sinterClose&&!opalSinter){opalSinter=buildOpalSinterVerges();liveWorld.add(opalSinter.root);}
 if(!sinterClose&&opalSinter){liveWorld.remove(opalSinter.root);opalSinter.dispose();opalSinter=null;}
 const opalClose=opalLakesNear(state.x,state.z);
 if(opalClose&&!opalLakes){opalLakes=buildOpalLakes();liveWorld.add(opalLakes.root);}
 if(!opalClose&&opalLakes){liveWorld.remove(opalLakes.root);opalLakes.dispose();opalLakes=null;}
 const eastRoad=kestrelRoadNear(state.x,state.z);
 if(eastRoad&&!kestrelRoad){kestrelRoad=buildKestrelRoad();liveWorld.add(kestrelRoad.root);}
 if(!eastRoad&&kestrelRoad){liveWorld.remove(kestrelRoad.root);kestrelRoad.dispose();kestrelRoad=null;}
 const kestrelScreeNear=kestrelTalusNear(state.x,state.z);
 if(kestrelScreeNear&&!kestrelTalus){kestrelTalus=buildKestrelTalus();liveWorld.add(kestrelTalus.root);}
 if(!kestrelScreeNear&&kestrelTalus){liveWorld.remove(kestrelTalus.root);kestrelTalus.dispose();kestrelTalus=null;}
 const stoneNear=kestrelWaystoneNear(state.x,state.z);
 if(stoneNear&&!kestrelWaystone){kestrelWaystone=buildKestrelWaystone(journeyLog.state().completed.includes('kestrel-mile-etched'));liveWorld.add(kestrelWaystone.root);}
 if(!stoneNear&&kestrelWaystone){liveWorld.remove(kestrelWaystone.root);kestrelWaystone.dispose();kestrelWaystone=null;}
 const juniperClose=kestrelJuniperNear(state.x,state.z);
 if(juniperClose&&!kestrelJunipers){kestrelJunipers=buildKestrelJunipers();liveWorld.add(kestrelJunipers.root);}
 if(!juniperClose&&kestrelJunipers){liveWorld.remove(kestrelJunipers.root);kestrelJunipers.dispose();kestrelJunipers=null;}
 const runnelClose=kestrelRunnelNear(state.x,state.z);
 if(runnelClose&&!kestrelRunnel){kestrelRunnel=buildKestrelRunnel();liveWorld.add(kestrelRunnel.root);}
 if(!runnelClose&&kestrelRunnel){liveWorld.remove(kestrelRunnel.root);kestrelRunnel.dispose();kestrelRunnel=null;}
 const fallstoneClose=cloudFallstoneNear(state.x,state.z);
 if(fallstoneClose&&!cloudFallstone){cloudFallstone=buildCloudFallstone();liveWorld.add(cloudFallstone.root);}
 if(!fallstoneClose&&cloudFallstone){liveWorld.remove(cloudFallstone.root);cloudFallstone.dispose();cloudFallstone=null;}
 const fallsWayClose=cloudFallsWayNear(state.x,state.z);
 if(fallsWayClose&&!cloudFallsWay){cloudFallsWay=buildCloudFallsWay();liveWorld.add(cloudFallsWay.root);}
 if(!fallsWayClose&&cloudFallsWay){liveWorld.remove(cloudFallsWay.root);cloudFallsWay.dispose();cloudFallsWay=null;}
 const cloudSedgeClose=cloudSedgeNear(state.x,state.z);
 if(cloudSedgeClose&&!cloudSedge){cloudSedge=buildCloudSedgeMeadows();liveWorld.add(cloudSedge.root);}
 if(!cloudSedgeClose&&cloudSedge){liveWorld.remove(cloudSedge.root);cloudSedge.dispose();cloudSedge=null;}
 const fernBanksClose=cloudFernsNear(state.x,state.z);
 if(fernBanksClose&&!cloudFernBanks){cloudFernBanks=buildCloudFernBanks();liveWorld.add(cloudFernBanks.root);}
 if(!fernBanksClose&&cloudFernBanks){liveWorld.remove(cloudFernBanks.root);cloudFernBanks.dispose();cloudFernBanks=null;}
 const cloudBridgeClose=cloudBridgeNear(state.x,state.z);
 if(cloudBridgeClose&&!cloudBridge){cloudBridge=buildCloudRootBridge();liveWorld.add(cloudBridge.root);}
 if(!cloudBridgeClose&&cloudBridge){liveWorld.remove(cloudBridge.root);cloudBridge.dispose();cloudBridge=null;}
 const cloudBrookClose=cloudBrookNear(state.x,state.z);
 if(cloudBrookClose&&!cloudStonebrook){cloudStonebrook=buildCloudStonebrook();liveWorld.add(cloudStonebrook.root);}
 if(!cloudBrookClose&&cloudStonebrook){liveWorld.remove(cloudStonebrook.root);cloudStonebrook.dispose();cloudStonebrook=null;}
 const cloudrootClose=cloudCanopyNear(state.x,state.z);
 if(cloudrootClose&&!cloudrootCanopy){cloudrootCanopy=buildCloudCanopy();liveWorld.add(cloudrootCanopy.root);}
 if(!cloudrootClose&&cloudrootCanopy){liveWorld.remove(cloudrootCanopy.root);cloudrootCanopy.dispose();cloudrootCanopy=null;}
 if(cloudrootCanopy)cloudrootCanopy.tick(state.x,state.z);
 const crownSteamNear=crownSteamVisible(state.x,state.z);
 if(crownSteamNear&&!crownSteamField){crownSteamField=buildCrownSteamField();liveWorld.add(crownSteamField.root);}
 if(!crownSteamNear&&crownSteamField){liveWorld.remove(crownSteamField.root);crownSteamField.dispose();crownSteamField=null;}
 const crownFescueClose=crownFescueNear(state.x,state.z);
 if(crownFescueClose&&!crownFescue){crownFescue=buildCrownFescue();liveWorld.add(crownFescue.root);}
 if(!crownFescueClose&&crownFescue){liveWorld.remove(crownFescue.root);crownFescue.dispose();crownFescue=null;}
 const crownFaultClose=crownOrganNear(state.x,state.z);
 if(crownFaultClose&&!crownFaultOrgan){crownFaultOrgan=buildCrownFaultOrgan();liveWorld.add(crownFaultOrgan.root);}
 if(!crownFaultClose&&crownFaultOrgan){liveWorld.remove(crownFaultOrgan.root);crownFaultOrgan.dispose();crownFaultOrgan=null;}
 if(crownFaultOrgan)crownFaultOrgan.tick(state.x,state.z);
 const crownTrailClose=crownTrailVisible(state.x,state.z);
 if(crownTrailClose&&!crownRimTrail){crownRimTrail=buildCrownRimTrail();liveWorld.add(crownRimTrail.root);}
 if(!crownTrailClose&&crownRimTrail){liveWorld.remove(crownRimTrail.root);crownRimTrail.dispose();crownRimTrail=null;}
 if(crownRimTrail)crownRimTrail.tick(state.x,state.z);
 const cinderwayNear=cinderwayVisible(state.x,state.z);
 if(cinderwayNear&&!cinderway){cinderway=buildCinderway();liveWorld.add(cinderway.root);}
 if(!cinderwayNear&&cinderway){liveWorld.remove(cinderway.root);cinderway.dispose();cinderway=null;}
 const ashwindWithin=ashwindVisible(state.x,state.z);
 if(ashwindWithin&&!ashwindStation){ashwindStation=buildAshwind();liveWorld.add(ashwindStation.root);}
 if(!ashwindWithin&&ashwindStation){liveWorld.remove(ashwindStation.root);ashwindStation.dispose();ashwindStation=null;}
 const shoreClose=glassShoreNear(state.x,state.z);
 if(shoreClose&&!glassShoreBeacons){glassShoreBeacons=buildGlassShoreBeacons();liveWorld.add(glassShoreBeacons.root);}
 if(!shoreClose&&glassShoreBeacons){liveWorld.remove(glassShoreBeacons.root);glassShoreBeacons.dispose();glassShoreBeacons=null;}
 const surveySillClose=sillVisible(state.x,state.z);
 if(surveySillClose&&!arcSurveySill){
  arcSurveySill=buildVaultSill();liveWorld.add(arcSurveySill.root);
  if(journeyLog.state().completed.includes('arc-sill-calibrated'))arcSurveySill.engage(true);
 }
 if(!surveySillClose&&arcSurveySill){liveWorld.remove(arcSurveySill.root);arcSurveySill.dispose();arcSurveySill=null;}
 const saddleClose=saddlePlantsVisible(state.x,state.z)&&!airSurvey;
 if(saddleClose&&!saddlePlants){saddlePlants=buildSaddlePlants();liveWorld.add(saddlePlants.root);}
 if(!saddleClose&&saddlePlants){liveWorld.remove(saddlePlants.root);saddlePlants.dispose();saddlePlants=null;}
 const windGateWithin=windGateVisible(state.x,state.z);
 if(windGateWithin&&!arcWindGate){arcWindGate=buildWindGate();liveWorld.add(arcWindGate.root);}
 if(!windGateWithin&&arcWindGate){liveWorld.remove(arcWindGate.root);arcWindGate.dispose();arcWindGate=null;}
 if(fernNear&&!fernreachClimb){fernreachClimb=buildFernreachClimbGravel();liveWorld.add(fernreachClimb.root);}
 if(!fernNear&&fernreachClimb){liveWorld.remove(fernreachClimb.root);fernreachClimb.dispose();fernreachClimb=null;}
 if(fernNear&&!fernreachSedges){fernreachSedges=buildFernreachSedgeFringe();liveWorld.add(fernreachSedges.root);}
 if(!fernNear&&fernreachSedges){liveWorld.remove(fernreachSedges.root);fernreachSedges.dispose();fernreachSedges=null;}
 if(fernNear&&!fernreachWhitewater){fernreachWhitewater=buildFernreachWhitewater();liveWorld.add(fernreachWhitewater.root);}
 if(!fernNear&&fernreachWhitewater){liveWorld.remove(fernreachWhitewater.root);fernreachWhitewater.dispose();fernreachWhitewater=null;}
 const marketNear=Math.hypot(state.x-SALTGLASS.x,state.z-SALTGLASS.z)<1960;
 if(marketNear&&!eastSpitArcades){eastSpitArcades=buildEastSpitArcades();liveWorld.add(eastSpitArcades.root);}
 if(!marketNear&&eastSpitArcades){liveWorld.remove(eastSpitArcades.root);eastSpitArcades.dispose();eastSpitArcades=null;}
 const cutterNear=Math.hypot(state.x-saltglassCutter.x,state.z-saltglassCutter.z)<1670;
 if(cutterNear&&!saltglassAnchoredCutter){saltglassAnchoredCutter=buildSaltglassAnchorageCutter();liveWorld.add(saltglassAnchoredCutter.root);}
 if(!cutterNear&&saltglassAnchoredCutter){liveWorld.remove(saltglassAnchoredCutter.root);saltglassAnchoredCutter.dispose();saltglassAnchoredCutter=null;}
 const dockClose=Math.hypot(state.x-SALTGLASS.x,state.z-SALTGLASS.z)<1700;
 if(dockClose&&!saltglassLanding){saltglassLanding=buildSaltglassLanding();liveWorld.add(saltglassLanding.root);}
 if(!dockClose&&saltglassLanding){liveWorld.remove(saltglassLanding.root);saltglassLanding.dispose();saltglassLanding=null;}
 if(dockClose&&!saltglassBoat){saltglassBoat=makeSaltglassFerry();liveWorld.add(saltglassBoat.root);}
 if(saltglassBoat)saltglassBoat.root.visible=dockClose||saltglassAfloat;
 if(dockClose&&!saltglassPier){saltglassPier=buildSaltglassTradePier();liveWorld.add(saltglassPier.root);}
 if(!dockClose&&saltglassPier){liveWorld.remove(saltglassPier.root);saltglassPier.dispose();saltglassPier=null;}
 const nearIvory=Math.hypot(state.x+151630,state.z-31755)<1350;
 if(nearIvory&&!ivoryRim){const path=ivoryGorgeRimPath();if(path){ivoryRim=buildIvoryRimMarks(path);ivoryRimProgress=ivoryRimTracker(path);liveWorld.add(ivoryRim.root);}}
 if(!nearIvory&&ivoryRim){liveWorld.remove(ivoryRim.root);ivoryRim.dispose();ivoryRim=null;ivoryRimProgress=null;}
 const nearKilns=Math.hypot(state.x-33275,state.z+62396)<853&&locationOptions.get('cinderKilns')!=='legacy';
 if(nearKilns&&!cinderKilnQuarter){cinderKilnQuarter=buildCinderKilnQuarter();liveWorld.add(cinderKilnQuarter.root);}
 if(!nearKilns&&cinderKilnQuarter){liveWorld.remove(cinderKilnQuarter.root);cinderKilnQuarter.dispose();cinderKilnQuarter=null;}
 const nearReeds=nearCauseway&&locationOptions.get('stillreedReeds')!=='legacy';
 if(nearReeds&&!stillreedVegetation){stillreedVegetation=makeStillreedVegetation();liveWorld.add(stillreedVegetation.root);}
 if(!nearReeds&&stillreedVegetation){liveWorld.remove(stillreedVegetation.root);stillreedVegetation.dispose();stillreedVegetation=null;}
 const nearBirds=nearCauseway&&locationOptions.get('stillreedBirds')!=='legacy';
 if(nearBirds&&!stillreedBirds){stillreedBirds=buildStillreedWaterfowl();liveWorld.add(stillreedBirds.root);}
 if(!nearBirds&&stillreedBirds){liveWorld.remove(stillreedBirds.root);stillreedBirds.dispose();stillreedBirds=null;}
 const nearbyField=localSurveySite(state.x,state.z,1020);
 if(fieldSite&&fieldSite.site.id!==nearbyField?.id){liveWorld.remove(fieldSite.root);fieldSite.dispose();fieldSite=null;}
 if(!fieldSite&&nearbyField){fieldSite=makeSurveyMotif(nearbyField,recordedSurvey.has(nearbyField.id));liveWorld.add(fieldSite.root);}
 const inCypress=inCypressBasin(state.x,state.z)&&locationOptions.get('cypress')!=='legacy';
 if(inCypress&&!cypressGrove){cypressGrove=buildCypressBasin();liveWorld.add(cypressGrove.root);}
 if(cypressGrove)cypressGrove.root.visible=inCypress;
 if(inCypress&&!canopyWalk){canopyWalk=buildCanopyWalk();liveWorld.add(canopyWalk.root);}
 if(canopyWalk)canopyWalk.root.visible=inCypress;
 const inSiltworks=atSiltworks(state.x,state.z);
 if(inSiltworks&&!siltWheel){siltWheel=buildOchreSiltworks();liveWorld.add(siltWheel.root);}
 if(siltWheel)siltWheel.root.visible=inSiltworks;
 const caravanRange=Math.hypot(state.x+19182,state.z+9750);
 if(caravanRange<1610&&!caravan){caravan=buildDuneCaravan();liveWorld.add(caravan.root);}
 if(caravan)caravan.root.visible=caravanRange<1610;
 const thermalRange=Math.hypot(state.x-warmGully.x,state.z-warmGully.z);
 if(thermalRange<1680&&!thermalGully){thermalGully=buildWhitecrownThermals();liveWorld.add(thermalGully.root);}
 if(thermalGully)thermalGully.root.visible=thermalRange<1680;
 const skyRange=Math.hypot(state.x-skyshard.x,state.z-skyshard.z);
 if(skyRange<2590&&!skyReach){skyReach=buildSkyshardReach();liveWorld.add(skyReach.root);}
 if(skyReach)skyReach.root.visible=skyRange<2590;
 const threadNear=Math.hypot(state.x-thread.x,state.z-thread.z);
 const trailNear=state.x>trailBounds.loX-980&&state.x<trailBounds.hiX+980&&state.z>trailBounds.loZ-980&&state.z<trailBounds.hiZ+980;
 if(trailNear&&!rainwoodMarks){rainwoodMarks=buildRainwoodTrailMarks();liveWorld.add(rainwoodMarks.root);}
 if(rainwoodMarks)rainwoodMarks.root.visible=trailNear;
 if(threadNear<1800&&!threadbridge){threadbridge=buildThreadbridge();liveWorld.add(threadbridge.root);}
 if(threadbridge)threadbridge.root.visible=threadNear<1800;
 const springRange=Math.hypot(state.x-springPosition.x,state.z-springPosition.z);
 if(springRange<1530&&!springCourt){springCourt=buildSpringCourt();liveWorld.add(springCourt.root);}
 if(springCourt)springCourt.root.visible=springRange<1530;
 water.material.uniforms.oasis.value=oasis;
 if(oasis>.004&&!water.material.uniforms.oasisDepth.value)water.material.uniforms.oasisDepth.value=buildBrasswaterSoundings();
 const windRange=Math.hypot(state.x-windGarden.x,state.z-windGarden.z);
 if(windRange<1610&&!coralGarden){coralGarden=buildWindGarden();liveWorld.add(coralGarden.root);}
 if(coralGarden)coralGarden.root.visible=windRange<1610;
 const foldRange=Math.hypot(state.x-iceGallery.x,state.z-iceGallery.z);
 if(foldRange<1480&&!iceCave){
  iceCave=buildHighfoldIceGallery();highfoldStorm=makeHighfoldStorm();
  liveWorld.add(iceCave.root,highfoldStorm.root);
 }
 if(iceCave){iceCave.root.visible=foldRange<1480;highfoldStorm.root.visible=foldRange<980;}
 const meridianRange=Math.hypot(state.x-meridian.x,state.z-meridian.z),rift=1-smoothTerrain(220,1340,meridianRange);
 if(meridianRange<1820&&!astrarium){astrarium=buildSableMeridian();liveWorld.add(astrarium.root);}
 if(astrarium)astrarium.root.visible=meridianRange<1820;
 const fenDist=Math.hypot(state.x-reedwaterRookery.x,state.z-reedwaterRookery.z),fen=1-smoothTerrain(440,1680,fenDist);
 if(fenDist<1850&&!rookery){rookery=createReedwaterRookery();reedFlock=buildReedwaterFlock();liveWorld.add(rookery.root,reedFlock.root);}
 if(rookery){rookery.root.visible=fenDist<1850;reedFlock.root.visible=fenDist<1150;}
 const stillreedBasin=stillreedWater(state.x,state.z);
 water.material.uniforms.fen.value=Math.max(fen,stillreedBasin);
 const shadedStillreed=locationOptions.get('stillreedWater')==='legacy'?0:stillreedBasin;
 water.material.uniforms.stillreedWet.value=shadedStillreed;
 const saltedShade=1-smoothTerrain(3030,3800,Math.hypot(state.x-SALTGLASS.x,state.z-SALTGLASS.z));
 water.material.uniforms.saltglassWet.value=water.material.uniforms.saltglassSoundings.value?saltedShade:0;
 const saltglassLight=locationOptions.get('saltglassLight')==='legacy'?0:saltedShade;
 if(saltedShade>.008&&!saltglassDepthRequested){saltglassDepthRequested=true;saltglassSoundings().then(t=>{water.material.uniforms.saltglassSoundings.value=t;water.material.uniforms.saltglassWet.value=1-smoothTerrain(3030,3800,Math.hypot(state.x-SALTGLASS.x,state.z-SALTGLASS.z));},e=>{console.warn(e.message);});}
 if(shadedStillreed>.008&&!water.material.uniforms.stillreedSoundings.value)
  water.material.uniforms.stillreedSoundings.value=makeStillreedSoundings();
 const glassRange=Math.hypot(state.x-GLASSCOIL.x,state.z-GLASSCOIL.z);
 const glassWater=1-smoothTerrain(2240,2770,glassRange);
 const gUniforms=water.material.uniforms;
 gUniforms.glassWater.value=glassWater;
 const coastReach=nacreZone(state.x,state.z);
 const frostLight=frostglassZone(state.x,state.z),frostCopper=renderURL.get("frost-light")==="last-light";
 const lakeReach=1+Math.max(glassWater*2.45,coastReach*7.5,emberBraidZone(state.x,state.z)*7.3,frostLight*5.2);water.scale.set(lakeReach,1,lakeReach);
 if(glassWater>.005&&!gUniforms.glassDepth.value)gUniforms.glassDepth.value=glassCoilSoundings();
 const coastal=blackglassRegion(state.x,state.z),golden=lateCoast?coastal:0;
 water.material.uniforms.coast.value=coastal;sky.material.uniforms.coast.value=coastal;
 water.material.uniforms.gloam.value=golden;sky.material.uniforms.gloam.value=golden;
 water.material.uniforms.waterSun.value.set(-.65-.16*golden,.50-.28*golden,-.4-.15*golden);
 skyFill.color.set('#d6e6f0').lerp(new T.Color('#9cacd0'),golden*.79);
 skyFill.groundColor.set('#6e7360').lerp(new T.Color('#544238'),golden*.73);
 skyFill.intensity=1.98-.62*golden;
 sun.intensity=2.37+.37*golden;
 scene.fog.color.set('#98afba').lerp(new T.Color('#a0b5a2'),fen*.61).lerp(new T.Color('#8f82a1'),golden*.63).lerp(new T.Color('#8ca99d'),undervine*.64);
 water.material.uniforms.fogColor.value.copy(scene.fog.color);
 if(coastal>.005&&!water.material.uniforms.soundings.value)water.material.uniforms.soundings.value=buildBlackglassSoundings();
 const ochreLight=ochreFoldWeight(state.x,state.z)>.52;
 const russet=locationOptions.get('russetLight')==='neutral'?0:russetLightStrength(state.x,state.z);
 const afterRain=locationOptions.get('stillreedLight')==='legacy'?0:stillreedBasin;
 const ivoryLight=locationOptions.get('ivoryLight')==='legacy'?0:1-smoothTerrain(1540,2690,Math.hypot(state.x-IVORY.x,state.z-IVORY.z));
 const ashLight=locationOptions.get('cinderLight')==='legacy'?0:1-smoothTerrain(660,1540,Math.hypot(state.x-33319,state.z+62790));
 if(ochreLight){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);
  scene.fog.density=.00040;
  skyFill.color.set('#c3d3ee');skyFill.groundColor.set('#836153');skyFill.intensity=1.22;
  sun.color.set('#ffcb96');sun.intensity=2.68;
 }else if(undervine>.18){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);
  scene.fog.density=.00070+.00062*undervine;
  skyFill.color.lerp(new T.Color('#c6d8d4'),undervine*.57);
  skyFill.intensity=1.18;
  sun.color.set('#ffd9a9');sun.intensity=2.7;
 }else if(oasis>.2){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);scene.fog.density=.00047;
  skyFill.intensity=1.57;sun.intensity=2.62;sun.color.set('#ffe1ae');
 }else if(skyRange<1220&&state.y>180){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);scene.fog.density=.00038;
  skyFill.intensity=1.39;sun.intensity=2.89;sun.color.set('#ffd8ac');
 }else if(windRange<840){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);scene.fog.density=.00053;
  skyFill.intensity=1.49;sun.intensity=2.61;sun.color.set('#ffd3a1');
 }else if(foldRange<860){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);scene.fog.density=.00057;
  skyFill.intensity=1.62;sun.intensity=2.28;sun.color.set('#f6ede0');
 }else if(rift>.2){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);scene.fog.density=.00057;
  skyFill.intensity=1.48;sun.intensity=2.61;sun.color.set('#ffd4a2');
 }else if(fen>.2){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);scene.fog.density=.00087;
  skyFill.intensity=1.83;sun.intensity=2.08;sun.color.set('#ffdfbb');
 }else if(coastal>.2){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);
  scene.fog.density=.00049;
  sun.color.set('#ffd9b1').lerp(new T.Color('#ffb66e'),golden);
 }else{
  sun.target.position.set(ford.x-offset.x,21,ford.z-offset.y);
  scene.fog.density=.00066;
  sun.color.set('#ffe5b8');
 }
 if(russet>.002&&!(blueHour&&!legacyWeather)){
  sun.color.lerp(new T.Color('#ffcb99'),russet*.88);sun.intensity+=russet*.25;
  skyFill.color.lerp(new T.Color('#a1bddc'),russet*.76);
  skyFill.groundColor.lerp(new T.Color('#836254'),russet*.71);
  skyFill.intensity-=russet*.74;scene.fog.density-=russet*.00023;
 }
 if(afterRain>.002&&!(blueHour&&!legacyWeather)){
  scene.fog.density=.00064+afterRain*.00024;
  sun.color.lerp(new T.Color('#ffc999'),afterRain*.83);
  sun.intensity+=afterRain*.35;
  skyFill.color.lerp(new T.Color('#b7d4df'),afterRain*.78);
  skyFill.groundColor.lerp(new T.Color('#52664c'),afterRain*.83);
  skyFill.intensity-=afterRain*.43;
  water.material.uniforms.waterSun.value.lerp(new T.Vector3(.82,.39,-.29),afterRain);
 }
 if(ashLight>.002&&!(blueHour&&!legacyWeather)){
  scene.fog.density=.00061+ashLight*.000156;
  sun.color.lerp(new T.Color('#ffbb91'),ashLight*.77);
  sun.intensity+=ashLight*.23;
  skyFill.color.lerp(new T.Color('#939ebe'),ashLight*.68);
  skyFill.groundColor.lerp(new T.Color('#635254'),ashLight*.80);
  skyFill.intensity-=ashLight*.53;
 }
 if(blueHour&&!legacyWeather){
  sun.target.position.set(state.x-offset.x,state.y,state.z-offset.y);
  sun.color.set('#a8bbff');sun.intensity=1.36;
  skyFill.color.set('#a0bbed');skyFill.groundColor.set('#4b5c74');skyFill.intensity=1.08;
  water.material.uniforms.waterSun.value.set(-.42,.25,.72);
  scene.fog.density=.00055;
 }
 sun.position.copy(sun.target.position).add(blueHour&&!legacyWeather?new T.Vector3(-225,195,128):ochreLight?new T.Vector3(-267,155,282):new T.Vector3(-322-55*golden,268-164*golden,-268+9*golden));
 shadowAnchorKey=null;
 if(russet>.002&&!(blueHour&&!legacyWeather)){
  const direction=sun.position.clone().sub(sun.target.position);
  direction.lerp(new T.Vector3(352,154,105),russet);sun.position.copy(sun.target.position).add(direction);
 }
 if(afterRain>.002&&!(blueHour&&!legacyWeather)){
  const v=sun.position.clone().sub(sun.target.position);
  v.lerp(new T.Vector3(321,179,-104),afterRain*.91);sun.position.copy(sun.target.position).add(v);
 }
 if(ashLight>.002&&!(blueHour&&!legacyWeather)){
  const d=sun.position.clone().sub(sun.target.position);
  d.lerp(new T.Vector3(330,123,-184),ashLight*.91);sun.position.copy(sun.target.position).add(d);
 }
 if(ivoryLight>.002&&!(blueHour&&!legacyWeather)){
  const d=sun.position.clone().sub(sun.target.position);
  d.lerp(new T.Vector3(268,212,-348),ivoryLight*.93);
  sun.position.copy(sun.target.position).add(d);
  sun.color.lerp(new T.Color('#ffe1bb'),ivoryLight*.86);sun.intensity+=.44*ivoryLight;
  skyFill.color.lerp(new T.Color('#9eacc5'),ivoryLight*.91);
  skyFill.groundColor.lerp(new T.Color('#837968'),ivoryLight*.74);
  skyFill.intensity-=.59*ivoryLight;
  scene.fog.density=.00058-.000164*ivoryLight;
 }
 if(saltglassLight>.01&&!(blueHour&&!legacyWeather)){
  const dir=sun.position.clone().sub(sun.target.position);
  dir.lerp(new T.Vector3(191,154,-394),saltglassLight*.92);sun.position.copy(sun.target.position).add(dir);
  sun.color.lerp(new T.Color('#ffe2af'),saltglassLight*.68);
  sun.intensity+=.71*saltglassLight;
  skyFill.color.lerp(new T.Color('#9cbadc'),saltglassLight*.87);
  skyFill.groundColor.lerp(new T.Color('#6c7963'),saltglassLight*.71);
  skyFill.intensity-=saltglassLight*.48;
  scene.fog.density=.00055-.00017*saltglassLight;
  water.material.uniforms.waterSun.value.lerp(dir.normalize(),saltglassLight);
 }
 const fernEye=fernLocal(state.x,state.z);
 const fernLight=Math.max(0,1-Math.max(Math.abs(fernEye.u)/3150,Math.abs(fernEye.v)/3320));
 const fernBlend=clip(fernLight*2.45,0,1);
 if(fernBlend>.002&&!(blueHour&&!legacyWeather)&&renderURL.get('fern-sky')!=='plain'){
  const d=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-143,232,339),fernBlend);
  sun.position.copy(sun.target.position).add(d);
  sun.color.lerp(new T.Color('#ffe1ac'),fernBlend*.95);
  sun.intensity+=.31*fernBlend;
  skyFill.color.lerp(new T.Color('#6d9fc9'),fernBlend*.75);
  skyFill.groundColor.lerp(new T.Color('#647b64'),fernBlend*.80);
  skyFill.intensity-=.35*fernBlend;
  scene.fog.density=.00065+fernBlend*.00015;
  water.material.uniforms.waterSun.value.lerp(d.normalize(),fernBlend);
 }
 const glassSky=glassWater*(renderURL.get('glass-sky')==='plain'?0:1);
 if(glassSky>.01&&!(blueHour&&!legacyWeather)){
  const sunVec=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(289,178,205),glassSky*.97);
  sun.position.copy(sun.target.position).add(sunVec);
  sun.color.lerp(new T.Color('#ffcc9a'),glassSky*.94);
  sun.intensity+=glassSky*.47;
  skyFill.color.lerp(new T.Color('#83abcb'),glassSky*.80);
  skyFill.groundColor.lerp(new T.Color('#6b6460'),glassSky*.68);
  skyFill.intensity-=.56*glassSky;
  scene.fog.density=.00058-glassSky*.000385;
  water.material.uniforms.waterSun.value.lerp(sunVec.normalize(),glassSky);
 }
 const arcEye=glassCoilLocal(state.x,state.z);
 const arcLook=smoothTerrain(8200,16100,arcEye.u)*(1-smoothTerrain(60300,71100,arcEye.u))*(1-smoothTerrain(7600,20500,Math.abs(arcEye.v-glassArcAxis(arcEye.u))));
 if(arcLook>.002&&!(blueHour&&!legacyWeather)){
  const align=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-257,179,306),arcLook*.96);
  sun.position.copy(sun.target.position).add(align);
  sun.color.lerp(new T.Color('#ffd4a3'),arcLook*.92);sun.intensity+=.32*arcLook;
  skyFill.color.lerp(new T.Color('#92aecb'),arcLook*.80);
  skyFill.groundColor.lerp(new T.Color('#7a705f'),arcLook*.84);
  skyFill.intensity-=.52*arcLook;scene.fog.density=.00058-.00031*arcLook;
 }
 const cloudVeil=cloudRootShelter(arcEye.u,arcEye.v);
 if(cloudVeil>.002&&!(blueHour&&!legacyWeather)){
  const f=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-191,155,-297),cloudVeil*.88);
  sun.position.copy(sun.target.position).add(f);
  sun.color.lerp(new T.Color('#eed5a4'),cloudVeil*.86);sun.intensity+=.27*cloudVeil;
  skyFill.color.lerp(new T.Color('#95c4c4'),cloudVeil*.79);
  skyFill.groundColor.lerp(new T.Color('#626a4d'),cloudVeil*.86);
  skyFill.intensity+=.16*cloudVeil;
  scene.fog.density=.00053+.000085*cloudVeil;
 }
 const kestrelDawn=kestrelLightStrength(state.x,state.z);
 if(kestrelDawn>.001&&!(blueHour&&!legacyWeather)){
  const dawn=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(287,151,-191),kestrelDawn*.94);
  sun.position.copy(sun.target.position).add(dawn);
  sun.color.lerp(new T.Color('#ffcb91'),kestrelDawn*.94);
  sun.intensity+=.49*kestrelDawn;
  skyFill.color.lerp(new T.Color('#769ecb'),kestrelDawn*.91);
  skyFill.groundColor.lerp(new T.Color('#776659'),kestrelDawn*.74);
  skyFill.intensity-=.31*kestrelDawn;
  scene.fog.density=scene.fog.density*(1-.79*kestrelDawn)+.00030*kestrelDawn;
  water.material.uniforms.waterSun.value.lerp(dawn.normalize(),kestrelDawn);
 }
 const opalSun=opalZone(state.x,state.z);
 if(opalSun>.001&&!(blueHour&&!legacyWeather)){
  const pearly=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-218,357,-161),opalSun*.93);
  sun.position.copy(sun.target.position).add(pearly);
  sun.color.lerp(new T.Color('#ffebbb'),opalSun*.95);
  sun.intensity+=.54*opalSun;
  skyFill.color.lerp(new T.Color('#9ecbee'),opalSun*.89);
  skyFill.groundColor.lerp(new T.Color('#869278'),opalSun*.75);
  skyFill.intensity+=.27*opalSun;
  scene.fog.density=scene.fog.density*(1-.83*opalSun)+.000228*opalSun;
  water.material.uniforms.waterSun.value.lerp(pearly.normalize(),opalSun);
 }
 const pineWeather=morrowZone(state.x,state.z);
 if(pineWeather>.001&&!(blueHour&&!legacyWeather)){
  const light=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(129,103,382),pineWeather*.975);
  sun.position.copy(sun.target.position).add(light);
  sun.color.lerp(new T.Color('#ffc788'),pineWeather*.88);
  sun.intensity+=.79*pineWeather;
  skyFill.color.lerp(new T.Color('#7eacc6'),pineWeather*.76);
  skyFill.groundColor.lerp(new T.Color('#313c37'),pineWeather*.83);
  skyFill.intensity*=1-.29*pineWeather;
  scene.fog.density=scene.fog.density*(1.-.88*pineWeather)+.00031*pineWeather;
  water.material.uniforms.waterSun.value.lerp(light.normalize(),pineWeather);
 }
 const nacreSea=nacreZone(state.x,state.z);
 if(nacreSea>.001&&!(blueHour&&!legacyWeather)){
  const light=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-180,268,-254),nacreSea*.89);
  sun.position.copy(sun.target.position).add(light);
  sun.color.lerp(new T.Color('#fff0ce'),nacreSea*.81);
  sun.intensity+=.52*nacreSea;
  skyFill.color.lerp(new T.Color('#90bad9'),nacreSea*.82);
  skyFill.groundColor.lerp(new T.Color('#59695d'),nacreSea*.76);
  scene.fog.density=scene.fog.density*(1.-.85*nacreSea)+.000185*nacreSea;
  water.material.uniforms.waterSun.value.lerp(light.normalize(),nacreSea);
 }
 const outerCopper=staveTwilight(state.x,state.z,nacreSea);
 if(outerCopper>.001&&!(blueHour&&!legacyWeather)){
  const light=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-282,123,255),outerCopper*.97);
  sun.position.copy(sun.target.position).add(light);
  sun.color.lerp(new T.Color('#ffd2a3'),outerCopper*.83);
  sun.intensity+=.41*outerCopper;
  skyFill.color.lerp(new T.Color('#89b0d0'),outerCopper*.83);
  skyFill.groundColor.lerp(new T.Color('#4d544e'),outerCopper*.85);
  skyFill.intensity*=1-.24*outerCopper;
  scene.fog.density=scene.fog.density*(1.-outerCopper)+.000211*outerCopper;
  water.material.uniforms.waterSun.value.lerp(light.normalize(),outerCopper);
 }
 if(frostLight>.001&&!(blueHour&&!legacyWeather)){
  // Low, raking light from behind the western coast. Keep cyan shade
  // separated from the direct amber key, rather than globally tinting it.
  const street=harborDaylight(state.x,state.z)*frostLight;
  const direction=frostCopper?new T.Vector3(283,143,271):new T.Vector3(-390,89,216).lerp(new T.Vector3(-139,197,294),street*.91);
  const beam=sun.position.clone().sub(sun.target.position).lerp(direction,frostLight*.97);
  sun.position.copy(sun.target.position).add(beam);
  sun.color.lerp(new T.Color(frostCopper?'#ffba86':'#ffc27d'),frostLight*.92);
  sun.intensity+=(frostCopper?1.25:1.32)*frostLight-.31*street;
  skyFill.color.lerp(new T.Color(frostCopper?'#9eb1d6':'#71a6d9'),frostLight*.92);
  skyFill.groundColor.lerp(new T.Color(frostCopper?'#60586e':'#363b45').lerp(new T.Color('#666158'),street*.83),frostLight*.94);
  skyFill.intensity-=(frostCopper?.52:.89)*frostLight-.49*street;
  scene.fog.density=scene.fog.density*(1.-frostLight)+(frostCopper?.00052:.000373)*frostLight;
  water.material.uniforms.waterSun.value.lerp(beam.normalize(),frostLight);
 }
 const thunderLight=thunderglassZone(state.x,state.z);
 if(thunderLight>.001&&!(blueHour&&!legacyWeather)){
  const beam=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-304,146,190),thunderLight*.97);
  sun.position.copy(sun.target.position).add(beam);
  sun.color.lerp(new T.Color('#fbdda9'),thunderLight*.94);
  sun.intensity+=.54*thunderLight;
  skyFill.color.lerp(new T.Color('#9ab6d9'),thunderLight*.95);
  skyFill.groundColor.lerp(new T.Color('#525a58'),thunderLight*.88);
  skyFill.intensity*=1-.16*thunderLight;
  scene.fog.density=scene.fog.density*(1.-thunderLight)+.000184*thunderLight;
  water.material.uniforms.waterSun.value.lerp(beam.normalize(),thunderLight);
 }
 const ember=emberBraidZone(state.x,state.z);
 if(ember>.001&&!(blueHour&&!legacyWeather)){
  const beam=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(264,156,265),ember*.97);
  sun.position.copy(sun.target.position).add(beam);
  sun.color.lerp(new T.Color('#ffcc9d'),ember*.89);
  sun.intensity+=.53*ember;
  skyFill.color.lerp(new T.Color('#94b3d4'),ember*.86);
  skyFill.groundColor.lerp(new T.Color('#736458'),ember*.81);
  skyFill.intensity*=1-.16*ember;
  scene.fog.density=scene.fog.density*(1.-ember)+.000192*ember;
  water.material.uniforms.waterSun.value.lerp(beam.normalize(),ember);
 }
 const veilSun=veilZone(state.x,state.z);
 if(veilSun>.001&&!(blueHour&&!legacyWeather)){
  const raking=sun.position.clone().sub(sun.target.position).lerp(new T.Vector3(-270,207,236),veilSun*.96);
  sun.position.copy(sun.target.position).add(raking);
  sun.color.lerp(new T.Color('#ffdaae'),veilSun*.95);
  sun.intensity+=.72*veilSun;
  skyFill.color.lerp(new T.Color('#a5b8d3'),veilSun*.89);
  skyFill.groundColor.lerp(new T.Color('#966957'),veilSun*.76);
  skyFill.intensity+=.21*veilSun;
  scene.fog.density=scene.fog.density*(1-.96*veilSun)+.000176*veilSun;
  water.material.uniforms.waterSun.value.lerp(raking.normalize(),veilSun);
 }
 sun.shadow.bias=-.00024-ivoryLight*.00031;
 sun.shadow.normalBias=(canFollowShadow(state.x,state.z)?.12:.26)+ivoryLight*.18;
 centerOuterShadow(true);
 if(!legacyWeather){
  weatherDirection.copy(sun.position).sub(sun.target.position);
  const r=skyRange<1350&&state.y>192?'Skyshard Reach':skyrimeStrength(state.x,state.z)>.62?'Highfold Peaks':climate(state.x,state.z).name;
  const palette=weatherFor(r,{coast:coastal>.32,lateCoast,oasis:oasis>.32,fold:foldRange<860,rift:rift>.2,fen:fen>.2,desert:windRange<840,blueHour,russet:russet>.57,fenbreak:afterRain>.36,ashlight:ashLight>.48,dolomite:ivoryLight>.51,windward:saltglassLight>.53,fernbreak:fernBlend>.49&&renderURL.get('fern-sky')!=='plain',glassrise:glassSky>.49,ashwind:arcLook>.56,cloudroot:cloudVeil>.41,kestrelDawn:kestrelDawn>.38,opalSun:opalSun>.40,veilbreak:veilSun>.43,nacre:nacreSea>.43,outerCopper,frostglass:frostLight>.45,frostCopper,ember:ember>.45,thunderglass:thunderLight>.45,morrow:pineWeather>.43});
  weatherSky.setLook(palette,weatherDirection);
 }
 renderer.shadowMap.needsUpdate=true;
 const swap=planStreamSwaps(tiles,p.tiles,aerial,fast);
 if(smoothFly){
  aerialSwaps=swap.replace;
  maxStreamPending=Math.max(maxStreamPending,aerialSwaps.length);
  for(const k of swap.aged)discardTerrainCell(k);
  finishAerialSwaps();
 }else{
  aerialSwaps=[];
  for(const k of swap.aged)discardTerrainCell(k);
  for(const {a,remove} of swap.replace){if(remove)discardTerrainCell(remove);warmTerrainCell(a,aerial,fast);}
 }
}

function followViewMode(){
 return viewFor(viewMode,{tunnel:inIceGallery(state),sail:flying,skiff:aboard});
}
function look(){
 const localWaterLine=swimming?((opalWaterAt(state.x,state.z)??morrowTarnWaterAt(state.x,state.z))?.y??WATER):WATER;
 if(takingSurvey&&(!active||flying||aboard||!nearRussetScope(russetSurveyCourt?.site,state)))takingSurvey=false;
 const portrait=coarsePointerMedia.matches&&camera.aspect<.83;
 const portraitLens=Math.min(96,2*Math.atan(Math.tan(24.5*Math.PI/180)/Math.max(.29,camera.aspect))*180/Math.PI);
 const f=takingSurvey?27:portrait?Math.max(62,portraitLens):62;
 if(camera.fov!==f){camera.fov=f;camera.updateProjectionMatrix();}
 const y=state.yaw,p=state.pitch;
 if(takingSurvey){
  camera.position.set(state.x-offset.x,state.y+1.72,state.z-offset.y);
  camera.lookAt(camera.position.x+Math.sin(y)*Math.cos(p),camera.position.y+Math.sin(p),camera.position.z+Math.cos(y)*Math.cos(p));
  sky.position.copy(camera.position);return;
 }
 if(aboard){
  camera.position.set(state.x-offset.x-Math.sin(y)*7.75+Math.cos(y)*2.7,state.y+3.95,state.z-offset.y-Math.cos(y)*7.75-Math.sin(y)*2.7);
  camera.lookAt(state.x-offset.x+Math.sin(y)*9.4,camera.position.y+Math.sin(p)*15,state.z-offset.y+Math.cos(y)*9.4);
  sky.position.copy(camera.position);return;
 }else if(followViewMode()==='third'){
  if(inspectSurveyor&&!active){
   const a=y+.35;camera.position.set(state.x-offset.x+Math.sin(a)*4.06,state.y+1.56,state.z-offset.y+Math.cos(a)*4.06);
   camera.lookAt(state.x-offset.x,state.y+1.18,state.z-offset.y);
   sky.position.copy(camera.position);return;
  }
  const u=Math.sin(y),v=Math.cos(y),d=swimming?3.74:5.77,side=swimming?2.20:.67;
  let range=d;
  for(let q=1;q<d;q+=.56){
   const ground=groundAtWalk(state.x-u*q+v*side,state.z-v*q-u*side);
   if(ground>state.y+2.12+q*.13){range=Math.max(.86,q-.52);break;}
  }
  const X=state.x-u*range+v*side,Z=state.z-v*range-u*side;
  const ascent=swimming?localWaterLine+1.83+Math.min(1.6,-p*1.8):state.y+2.83+Math.min(1.9,-p*2.3),Y=Math.max(ascent,groundAtWalk(X,Z)+.65);
  camera.position.set(X-offset.x,Y,Z-offset.y);
  const aim=swimming?1.47:5.48;
  camera.lookAt(state.x-offset.x+u*aim,(swimming?localWaterLine+.25:state.y+1.53)+Math.sin(p)*(swimming?8.4:14.7),state.z-offset.y+v*aim);
  sky.position.copy(camera.position);return;
 }else{
  const eyes=swimming?Math.max(state.y+1.72,localWaterLine+.96+.075*Math.sin(t*3.8)):state.y+1.72;
  camera.position.set(state.x-offset.x,eyes,state.z-offset.y);
 }
 camera.lookAt(camera.position.x+Math.sin(y)*Math.cos(p),camera.position.y+Math.sin(p),camera.position.z+Math.cos(y)*Math.cos(p));
 sky.position.copy(camera.position);
}
const keys=new Set(),button=document.querySelector('#walk'),launch=document.querySelector('#sail'),ui=document.querySelector('#telemetry'),hearth=document.querySelector('#hearth'),waystation=document.querySelector('#waystation'),switchSignal=document.querySelector('#signal-light'),vesselButton=document.querySelector('#vessel'),rookeryButton=document.querySelector('#rookery-gate'),meridianButton=document.querySelector('#meridian-wheel'),cairnButton=document.querySelector('#cairn-signal'),windButton=document.querySelector('#wind-lift'),springButton=document.querySelector('#spring-wheel'),viewButton=document.querySelector('#camera-view'),skyButton=document.querySelector('#skyshard-sign'),thermalButton=document.querySelector('#whitecrown-steam-sign'),surveyButton=document.querySelector('#field-survey-sign'),siltButton=document.querySelector('#silt-wheel'),canopyButton=document.querySelector('#canopy-blind'),skyTimeButton=document.querySelector('#sky-time');
let crosswindPin=null,crosswindStatus='idle';
const soundscape=makeFrontierSoundscape(),soundControl=document.querySelector('#frontier-sound');
 soundControl.hidden=!soundscape.state().supported;
 soundControl.onclick=async()=>{
  const on=await soundscape.set(!soundscape.state().enabled);
  soundControl.setAttribute('aria-pressed',String(on));
  soundControl.textContent=on?'Sound on':'Sound off';
 };
 document.addEventListener('visibilitychange',()=>soundscape.hidden(document.hidden));
const surveySillControl=document.createElement('button');surveySillControl.type='button';surveySillControl.id='survey-sill-control';
 surveySillControl.textContent='Align survey rings';surveySillControl.hidden=true;launch.after(surveySillControl);
 function canAlignSurveySill(){return !!arcSurveySill&&active&&!flying&&!aboard&&!swimming&&sillControlNear(state.x,state.z)&&!arcSurveySill.state().engaged;}
 function alignSurveySill(){return canAlignSurveySill()&&arcSurveySill.engage();}
 surveySillControl.onclick=alignSurveySill;
const crosswindButton=document.createElement('button');crosswindButton.type='button';crosswindButton.id='crosswind';crosswindButton.hidden=true;launch.after(crosswindButton);
const marketSpeech=document.querySelector('#market-speech');
let nacreTalk=null,nacreTalkUntil=0;
const localNacreSpeaker=()=>active&&!flying&&!aboard&&!swimming?nacreRoadTravellers?.speaker(state)??null:null;
const compass=document.querySelector('#compass'),atlas=attachFrontierAtlas(()=>state,p=>{
 if(!p){compass.hidden=true;return;}compass.hidden=false;
 const relative=Math.abs(p.relative),indicator=relative<.14?'↑':p.relative<0?'←':'→';
 compass.textContent=indicator+'  '+p.name+'  ·  '+p.text+'  /  '+String(p.heading).padStart(3,'0')+'°';
},()=>[...recordedSurvey.values(),...marketNotebook.values()]);
const journeyLog=attachExpeditions(atlas);
const emberQuarryJourney=makeQuarryExpedition();
const watershedJourney=makeWatershedJourney();
const stillreedCrossing=makeStillreedCrossingTracker(causeway.lo,causeway.hi);
const fernCrossing=makeStillreedCrossingTracker(fernBridgeRoute.lo,fernBridgeRoute.hi);
const glassSwim=makeGlassCoilTracker();
const windGateWalk=makeWindGateTracker();
let underpassProgress=0,rookeryPassStarted=false,windRideStarted=false,trailProgress=-1;
window.addEventListener('keydown',e=>{if((e.code==='KeyM'||e.code==='KeyJ')&&!e.repeat)keys.clear();});
document.querySelector('#open-atlas').addEventListener('click',()=>keys.clear());
document.querySelector('#open-expeditions').addEventListener('click',()=>keys.clear());
function toggleView(){
 viewMode=viewMode==='first'?'third':'first';
 if(viewMode==='third'&&!surveyor){surveyor=makeFrontierSurveyor();liveWorld.add(surveyor.root);}
 viewButton.textContent=viewMode==='third'?'First person':'Third person';
}
viewButton.onclick=toggleView;
window.addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat)toggleView();});
let skyRecorded=false;try{skyRecorded=localStorage.getItem('wildshard-skyshard-recorded')==='1';}catch{}
function recordSkyshard(){
 if(!active||flying||aboard||!nearSkyMark(state.x,state.z,state.y))return;
 skyRecorded=true;journeyLog.complete('skyshard-recorded');
 try{localStorage.setItem('wildshard-skyshard-recorded','1');}catch{}
}
skyButton.onclick=recordSkyshard;
function recordThermals(){
 if(!active||flying||aboard||!nearThermalSurvey(state.x,state.z))return;
 journeyLog.complete('whitecrown-thermals-recorded');
}
thermalButton.onclick=recordThermals;
function turnSiltworks(){
 if(!active||flying||aboard||!nearSiltTurn(state.x,state.z))return;
 siltActive=!siltActive;
 if(siltActive)journeyLog.complete('ochre-siltworks-running');
 try{localStorage.setItem('wildshard-siltwheel',siltActive?'on':'off');}catch{}
}
siltButton.onclick=turnSiltworks;
function setSkyTime(){
 if(legacyWeather)return;
 blueHour=!blueHour;
 try{localStorage.setItem('wildshard-blue-hour',blueHour?'on':'off');}catch{}
 skyTimeButton.textContent=blueHour?'Switch to daylight':'Switch to blue hour';
 stream(true);
}
skyTimeButton.onclick=setSkyTime;
skyTimeButton.hidden=legacyWeather;
skyTimeButton.textContent=blueHour?'Switch to daylight':'Switch to blue hour';
window.addEventListener('keydown',e=>{if(e.code==='KeyT'&&!e.repeat&&!atlas.isOpen()&&!journeyLog.open())setSkyTime();});

function openCanopyBlind(){
 if(!active||flying||aboard||!nearCanopyBlind(state.x,state.z,state.y))return;
 reedwaterBlindOpen=!reedwaterBlindOpen;
 if(reedwaterBlindOpen)journeyLog.complete('reedwater-canopy-blind-opened');
 try{localStorage.setItem('wildshard-reedwater-blind',reedwaterBlindOpen?'open':'closed');}catch{}
}
canopyButton.onclick=openCanopyBlind;


function recordFieldSurvey(){
 if(!active||flying||aboard||!canSurvey(fieldSite?.site,state.x,state.z,state.y))return;
 const {id,name,x,z,kind}=fieldSite.site;
 recordedSurvey.delete(id);recordedSurvey.set(id,{id,name,x,z,kind});
 while(recordedSurvey.size>96)recordedSurvey.delete(recordedSurvey.keys().next().value);
 fieldSite.setRecorded();
 if(atlas.target()?.id===id)atlas.selectWaypoint({id,name,x,z,kind});
 try{localStorage.setItem('wildshard-field-surveys',JSON.stringify([...recordedSurvey.values()]));}catch{}
}
surveyButton.onclick=recordFieldSurvey;
let springOn=false;try{springOn=localStorage.getItem('wildshard-brasswater-spring')==='1';}catch{}
function turnSpring(){
 if(!active||flying||aboard||!nearSpringWheel(state.x,state.z,state.y))return;
 springOn=!springOn;
 if(springOn)journeyLog.complete('brasswater-flowing');
 try{localStorage.setItem('wildshard-brasswater-spring',springOn?'1':'0');}catch{}
}
springButton.onclick=turnSpring;
function turnWindLift(){
 if(!active||flying||aboard||!canTurnLift(state.x,state.z,state.y,windLift.h))return;
 if(Math.abs(windLift.v)>.20)return;
 windTarget=!windTarget;
 if(windTarget&&windLift.h<.12)windRideStarted=true;
}
windButton.onclick=turnWindLift;
let nacreEntered=false,nacreSwum=false;
let frostSkiffAfloat=false,frostPort=0,frostPassage=null;
try{if(mode!=='frostglass-skiff'&&localStorage.getItem('wildshard-frostglass-skiff')==='needle')frostPort=1;}catch{}
let dockedAtCairn=false,cairnRecorded=false,saltglassAfloat=false,saltglassAtPort=0,saltglassCurrentTrip,opalPuntAfloat=false;
let nacreSkiffAfloat=false,nacreSkiffPort=0,nacreCurrentPassage;
try{const where=localStorage.getItem('wildshard-nacre-skiff-port');nacreSkiffPort=where==='east'?1:where==='stavehaven'?2:0;}catch{}

try{saltglassAtPort=localStorage.getItem('wildshard-saltglass-ferry')==='east'?1:0;}catch{}
const saltglassCanBoard=()=>saltglassAtDock(saltglassAtPort,state.x,state.z,state.y);

try{
 dockedAtCairn=localStorage.getItem('wildshard-skiff-at-cairn')==='1';
 cairnRecorded=localStorage.getItem('wildshard-cairn-recorded')==='1';
}catch{}
function recordCairn(){
 if(!active||flying||aboard||!atCairnMark(state.x,state.z,state.y))return;
 cairnRecorded=true;journeyLog.complete('cairn-recorded');
 try{localStorage.setItem('wildshard-cairn-recorded','1');}catch{}
}
cairnButton.onclick=recordCairn;
let meridianAligned=false;try{meridianAligned=localStorage.getItem('wildshard-sable-meridian-aligned')==='1';}catch{}
function alignMeridian(){
 if(!active||flying||aboard||!atMeridianWheel(state.x,state.z,state.y))return;
 meridianAligned=!meridianAligned;
 if(meridianAligned)journeyLog.complete('meridian-aligned');
 try{localStorage.setItem('wildshard-sable-meridian-aligned',meridianAligned?'1':'0');}catch{}
}
meridianButton.onclick=alignMeridian;
let rookeryOpen=false;try{rookeryOpen=localStorage.getItem('wildshard-rookery-reed-gate')==='1';}catch{}
function turnRookeryGate(){
 if(!active||flying||aboard||!atReedwaterGate(state.x,state.z,state.y))return;
 rookeryOpen=!rookeryOpen;rookeryPassStarted=rookeryOpen;
 try{localStorage.setItem('wildshard-rookery-reed-gate',rookeryOpen?'1':'0');}catch{}
}
rookeryButton.onclick=turnRookeryGate;
let signalOn=false;try{signalOn=localStorage.getItem('wildshard-blackglass-signal')==='1';}catch{}
const nearSignal=()=>atSignal(state.x,state.z)&&Math.abs(state.y-station.y)<1.55;
function tendSignal(){
 if(!active||flying||aboard||!nearSignal())return;
 signalOn=!signalOn;
 if(signalOn)journeyLog.complete('blackglass-lit');
 try{localStorage.setItem('wildshard-blackglass-signal',signalOn?'1':'0');}catch{}
}
switchSignal.onclick=tendSignal;
let discovered=false;try{discovered=localStorage.getItem('wildshard-frontier-bridgewatch-discovered')==='1';}catch{}
const nearFire=()=>Math.hypot(state.x-fire.x,state.z-fire.z)<3.36&&Math.abs(state.y-fire.y)<1.2;
function recordWaystation(){
 if(!active||flying||aboard||!nearFire())return;
 discovered=true;journeyLog.complete('bridgewatch-recorded');
 try{localStorage.setItem('wildshard-frontier-bridgewatch-discovered','1');}catch{}
}
hearth.onclick=recordWaystation;
function toggleStillreedRelay(){
 if(!active||flying||aboard||!stillreedSignalTower||!canReachStillreedRelay(state))return false;
 const on=stillreedRelay.toggle(t);
 if(on)journeyLog.complete('stillreed-relay-lit');
 try{localStorage.setItem('wildshard-stillreed-relay',on?'lit':'out');}catch{}
 return true;
}
function toggleRussetScope(){
 const site=russetSurveyCourt?.site;
 if(!active||flying||aboard||!nearRussetScope(site,state))return false;
 takingSurvey=!takingSurvey;
 if(takingSurvey)state={...state,yaw:site.yaw,pitch:site.pitch};
 return true;
}
function traceOpalGauge(){
 if(!opalGauges||!active||flying||aboard||swimming)return false;
 const spot=opalGaugeAt(state.x,state.z);
 if(!spot||!opalGauges.trace(spot.id))return false;
 journeyLog.complete(spot.id);return true;
}
function traceKestrelMile(){
 if(!kestrelWaystone||!active||flying||aboard||swimming||!canTraceKestrelWaystone(state.x,state.z))return false;
 kestrelWaystone.trace();journeyLog.complete('kestrel-mile-etched');return true;
}
function turnCloudMill(){
 if(!cloudMill||!active||flying||aboard||swimming||!cloudMillCanOperate(state.x,state.z))return false;
 if(cloudMill.turn())journeyLog.complete('cloudroot-mill-open');return true;
}
function interactInWorld(){if(!active||atlas.isOpen()||journeyLog.open())return;
 if(emberGauge&&!flying&&!swimming&&!aboard&&gaugeCanRead(state,emberGauge.ground)){
  journeyLog.complete(EMBER_GAUGE_RECORDED);emberGauge.record(true);return;
 }

 if(nacreSaltMarket&&!flying&&!swimming&&!aboard&&nacreMarketCanRead(state,nacreSaltMarket.ledgerGround)){
  nacreSaltMarket.mark();journeyLog.complete('nacre-salt-ledger-recorded');return;
 }
 const speaker=localNacreSpeaker();
 if(speaker){
  nacreTalk=speaker;nacreTalkUntil=t+7.5;
  marketSpeech.textContent=speaker.name+': '+speaker.line;marketSpeech.hidden=false;
  return;
 }
 if(tarnSurveyor&&!flying&&!swimming&&!aboard&&tarnSurveyorCanRecord(state,tarnSurveyor.ground)){
  tarnSurveyor.setRecorded();journeyLog.complete('greyglass-water-survey-recorded');
  if(watershedJourney.takeReading(state))journeyLog.complete('morrowpine-watershed-journey');
  return;
 }if(active&&nacreLantern&&!flying&&!swimming&&!aboard&&nacreLanternCanUse(state,nacreLantern.ground)){
  nacreLantern.ignite();journeyLog.complete('nacre-pearl-lantern-lit');return;
 }if(traceOpalGauge()||traceKestrelMile()||turnCloudMill()||alignSurveySill()||toggleRussetScope()||toggleStillreedRelay())return;recordWaystation();tendSignal();turnRookeryGate();alignMeridian();recordCairn();turnWindLift();turnSpring();recordSkyshard();recordThermals();recordFieldSurvey();turnSiltworks();openCanopyBlind();}
window.addEventListener('keydown',e=>{if(e.code==='KeyE'&&!e.repeat)interactInWorld();});
document.querySelector('#touch-use').onclick=interactInWorld;
const nearBerth=()=>(frostSkiff&&frostSkiffCanBoard(state,frostPort))||(nacreCoastSkiff&&nacreSkiffCanBoard(state,nacreSkiffPort))||(opalPunt&&opalPuntCanBoard(state))||saltglassCanBoard()||(dockedAtCairn?cairnOnFoot(state.x,state.z,state.y):canEmbark(state.x,state.z,state.y));
const atCairnMooring=()=>cairnMoorable(state.x,state.z,state.vesselSpeed);
const atBlackglassMooring=()=>canDisembark(state.x,state.z,state.vesselSpeed);
const moorable=()=>frostSkiffAfloat?frostSkiffMoor(state)>=0:nacreSkiffAfloat?nacreSkiffMoor(state)>=0:opalPuntAfloat?opalPuntCanMoor(state):saltglassAfloat?saltglassMooring(state)>=0:atBlackglassMooring()||atCairnMooring();
function toggleBoat(){
 if(!active||flying)return;
 if(frostSkiffAfloat){
  const i=frostSkiffMoor(state);if(i<0)return;
  if(frostPassage?.reached(i))journeyLog.complete(FROST_SKIFF_CROSSING);
  frostPort=i;frostSkiffAfloat=false;aboard=false;frostPassage=null;
  const a=frostSkiffDocks[i];currentWalkY=a.deck;
  state={...a.foot,y:footHeight(a.foot.x,a.foot.z),yaw:a.bearing+Math.PI,pitch:-.06,vy:0};
  try{localStorage.setItem('wildshard-frostglass-skiff',i?'needle':'coldwater');}catch{}
  return;
 }
 if(!aboard&&frostSkiff&&frostSkiffCanBoard(state,frostPort)){
  const a=frostSkiffDocks[frostPort];if(!frostSkiffHull(a.x,a.z,a.bearing))return;
  aboard=true;frostSkiffAfloat=true;frostPassage=frostSkiffPassage(frostPort);
  state={x:a.x,z:a.z,y:WATER,yaw:a.bearing,bearing:a.bearing,pitch:-.15,vy:0,vesselSpeed:0,vesselRudder:0};
  return;
 }
 if(nacreSkiffAfloat){
  const i=nacreSkiffMoor(state);if(i<0)return;
  if(nacreCurrentPassage?.passed(i))journeyLog.complete('nacre-narrows-crossed-by-skiff');
  if(nacreCurrentPassage?.landedStave(i))journeyLog.complete(NACRE_STAVE_LANDING);
  nacreSkiffPort=i;nacreSkiffAfloat=false;aboard=false;nacreCurrentPassage=undefined;
  const a=nacreSkiffDocks[i];currentWalkY=a.deck;
  state={...a.foot,y:footHeight(a.foot.x,a.foot.z),yaw:a.bearing+Math.PI,pitch:-.04,vy:0};
  try{localStorage.setItem('wildshard-nacre-skiff-port',['west','east','stavehaven'][i]);}catch{}
  return;
 }
 if(!aboard&&nacreCoastSkiff&&nacreSkiffCanBoard(state,nacreSkiffPort)){
  const a=nacreSkiffDocks[nacreSkiffPort];
  aboard=true;nacreSkiffAfloat=true;nacreCurrentPassage=nacreCoastPassage(nacreSkiffPort);
  state={x:a.x,z:a.z,y:WATER,yaw:a.bearing,bearing:a.bearing,pitch:-.16,vy:0,vesselSpeed:0,vesselRudder:0};
  return;
 }
 if(opalPuntAfloat){
  if(!opalPuntCanMoor(state))return;
  const w=OPAL_PUNT_WALK;opalPuntAfloat=false;aboard=false;
  currentWalkY=Infinity;state={...w,y:footHeight(w.x,w.z),yaw:OPAL_PUNT.yaw,pitch:-.055,vy:0};
  return;
 }
 if(!aboard&&opalPunt&&opalPuntCanBoard(state)){
  opalPuntAfloat=true;aboard=true;
  state={x:OPAL_PUNT.x,z:OPAL_PUNT.z,y:OPAL_PUNT.waterY,yaw:OPAL_PUNT.yaw,bearing:OPAL_PUNT.yaw,pitch:-.067,vesselSpeed:0,vesselRudder:0,vy:0};
  return;
 }
 if(saltglassAfloat){
  const port=saltglassMooring(state);
  if(port<0)return;
  if(saltglassCurrentTrip?.reachedEast(port))journeyLog.complete('saltglass-crossed-east');
  saltglassAtPort=port;aboard=false;saltglassAfloat=false;saltglassCurrentTrip=undefined;
  const f=saltglassDocks[port].foot;currentWalkY=8.12;
  state={...f,y:footHeight(f.x,f.z),yaw:saltglassBearings[1-port],pitch:-.08,vy:0};
  try{localStorage.setItem('wildshard-saltglass-ferry',port?'east':'west');}catch{}
  return;
 }
 if(!aboard&&saltglassCanBoard()&&saltglassReady(saltglassAtPort)){
  const q=saltglassDocks[saltglassAtPort],yaw=saltglassBearings[saltglassAtPort];
  aboard=true;saltglassAfloat=true;
  state={x:q.x,z:q.z,y:WATER,yaw,bearing:yaw,pitch:-.16,vy:0,vesselSpeed:0,vesselRudder:0};
  saltglassCurrentTrip=saltglassTransit(state,saltglassAtPort===0);
  if(saltglassAtPort===0)journeyLog.complete('saltglass-boarded-west');
  return;
 }
 if(aboard){
  if(!moorable())return;
  dockedAtCairn=atCairnMooring();aboard=false;
  if(dockedAtCairn)journeyLog.complete('cairn-mooring');
  const p=dockedAtCairn?farFoot:berthWalk;
  state={...p,y:footHeight(p.x,p.z),yaw:quay.yaw,pitch:-.10,vy:0};
  try{localStorage.setItem('wildshard-skiff-at-cairn',dockedAtCairn?'1':'0');}catch{}
 }else{
  const b=dockedAtCairn?cairnPort:berth,yaw=dockedAtCairn?returnBearing:quay.yaw;
  if(!nearBerth()||!hullAdmissible(b.x,b.z,yaw,rampY)||!cairnHullAllows(b.x,b.z,yaw))return;
  aboard=true;
  state={...b,y:WATER,yaw,bearing:yaw,pitch:-.20,vy:0,vesselSpeed:0,vesselRudder:0};
 }
}
vesselButton.onclick=toggleBoat;
window.addEventListener('keydown',e=>{if(e.code==='KeyF'&&!e.repeat)toggleBoat();});
function cancelCrosswind(reason='idle'){crosswindPin=null;crosswindStatus=reason;}
function toggleCrosswind(){
 if(crosswindPin){cancelCrosswind('manual');return;}
 const p=atlas.target();
 if(!active||!flying||aboard||atlas.isOpen()||journeyLog.open()||!p)return;
 if(!Number.isFinite(p.x)||!Number.isFinite(p.z)||Math.hypot(state.x-p.x,state.z-p.z)<105)return;
 crosswindPin={x:p.x,z:p.z,name:p.name};crosswindStatus='engaged';
}
crosswindButton.onclick=toggleCrosswind;
window.addEventListener('keydown',e=>{if(e.code==='KeyB'&&!e.repeat)toggleCrosswind();});
function toggleSail(){
 if(!active||aboard)return;
 flying=!flying;sail.visible=flying;
 launch.textContent=flying?'Stow survey sail':'Raise survey sail';
 if(!flying){state.vy=0;cancelCrosswind();}
}
launch.onclick=toggleSail;
window.addEventListener('keydown',e=>{if(e.code==='KeyG'&&!e.repeat)toggleSail();});
const onkey=e=>['KeyC','KeyW' ,'KeyA','KeyS','KeyD','ShiftLeft','ShiftRight','Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code);
window.addEventListener('keydown',e=>{if(active&&!atlas.isOpen()&&!journeyLog.open()&&onkey(e)){if(crosswindPin){cancelCrosswind('manual');}keys.add(e.code);e.preventDefault();}});
window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
button.onclick=()=>{active=!active;document.documentElement.dataset.playing=String(active);button.textContent=active?'Pause exploration':'Walk the frontier';launch.hidden=!active;if(!active)keys.clear();};
const cv=renderer.domElement;
cv.addEventListener('pointerdown',e=>{if(!active)return;drag=[e.clientX,e.clientY,e.pointerId];cv.setPointerCapture(e.pointerId);});
cv.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag[2])return;
 state.yaw-=(e.clientX-drag[0])*.005;state.pitch=clip(state.pitch-(e.clientY-drag[1])*.004,-1.22,1.22);drag=[e.clientX,e.clientY,e.pointerId];});
for(const event of ['pointerup','pointercancel'])cv.addEventListener(event,()=>{drag=null;});
document.querySelectorAll('[data-k]').forEach(el=>{
 const k=el.dataset.k;
 el.onpointerdown=e=>{if(active){if(crosswindPin)cancelCrosswind('manual');keys.add(k);}el.setPointerCapture(e.pointerId);};
 el.onpointerup=el.onpointercancel=()=>keys.delete(k);
});
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
function stayClearOfTrunks(x,z){
 const X=Math.floor(x/TILE),Z=Math.floor(z/TILE);
 for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){
  const cell=tiles.get((X+i)+':'+(Z+j));
  for(const stems of [cell?.forest?.stems,cell?.morrowPines?.stems])if(stems)
   for(const b of stems)if((x-b.x)**2+(z-b.z)**2<b.r*b.r)return false;
 }
 return true;
}
function frame(now){
 const rawFrame=last?now-last:0,dt=Math.min(.22,rawFrame/1000);last=now;
 if(sailmakersRow)sailmakersRow.update(state.x,state.z,dt);
 lowerHarbor?.setLights(state.x,state.z);
 if(atlas.isOpen()||journeyLog.open()){requestAnimationFrame(frame);return;}
 if(crosswindPin&&(crosswindPin.x!==atlas.target()?.x||crosswindPin.z!==atlas.target()?.z))cancelCrosswind('waypoint changed');
 if(graphics.sample(rawFrame,active&&document.visibilityState==='visible'))applyGraphics();
 t+=dt;threadTime=t;clifftopScrub?.update(t);
 if(coralGarden?.root.visible)windLift=stepWindLift(windLift,windTarget,dt);
 let stepSpeed=0,hardRun=false;
 if(active){
  const prevX=state.x,prevZ=state.z, input={forward:keys.has('KeyW')||keys.has('ArrowUp'),back:keys.has('KeyS')||keys.has('ArrowDown'),left:keys.has('KeyA')||keys.has('ArrowLeft'),
   right:keys.has('KeyD')||keys.has('ArrowRight'),fast:keys.has('ShiftLeft')||keys.has('ShiftRight'),jump:keys.has('Space'),climb:keys.has('Space'),descend:keys.has('KeyC')};
  const motionDt=aboard&&!opalPuntAfloat?skiffFrameBudget(rawFrame/1000,document.visibilityState==='visible',input,state.vesselSpeed):dt;
  const n=Math.max(1,Math.ceil(motionDt/.049)),step=motionDt/n;
  for(let i=0;i<n;i++){
   currentWalkY=state.y;
   const permit=(s,x,z)=>(!harborLoading||harborLoadingClear(x,z))&&(!lowerHarborGallery||lowerHarborGalleryClear(x,z))&&(!lowerHarbor||lowerHarborClear(x,z))&&(!needleClimb||needleBelvedereClear(x,z))&&(!needleLanding||needleLandingClear(x,z))&&(!chartCourt||chartCourtClear(x,z))&&(!quinceCourts||quinceCourtsClear(x,z))&&(!chartRelay||chartRelayClear(x,z))&&(!sailmakersRow||sailmakersClear(x,z))&&(!coldwaterOverlook||coldwaterOverlookClear(x,z))&&(!coldwaterHillside||hillsideClear(x,z))&&(!coldwaterThreshold||coldwaterThresholdClear(x,z))&&(!coldwaterTidalMarket||tidalMarketClear(x,z))&&(!coldwaterHeadlands||coldwaterHeadlandsClear(x,z))&&frostQuayClear(s,x,z)&&blueSpanClear(s,x,z)&&chalkWayhouseClear(s,x,z)&&(!chalkWindow||chalkWindow.clear(s,x,z))&&(!emberHoist||emberHoist.clear(s,x,z))&&(!emberTalus||emberTalus.clear(s,x,z))&&(!emberRustspan||rustClear(s,x,z))&&(!emberGauge||gaugeClear(s,x,z))&&(!emberBankLife||emberBankLife.clear(s,x,z))&&(!staveFishery||staveFishery.clear(s,x,z))&&(!staveStrata||staveStrata.clear(s,x,z))&&(!ridgeRest||ridgeRestClear(s,x,z))&&(!morrowBridge||morrowBridgeClear(s,x,z))&&(!nacreLantern||nacreLanternAllows(s,x,z))&&(!nacreSaltMarket||nacreMarketAllows(s,x,z))&&(!nacreLanding||nacreJettyClear(s,x,z))&&(!nacreGrotto||grottoPassable(x,s.y,z,nacreGrotto.base))&&(!veilArch||veilArchClear(x,z))&&bridgeCanAdvance(s,x,z)&&outpostCanAdvance(s,x,z)&&signalCanAdvance(x,z)&&stayClearOfTrunks(x,z)&&(!morrowTrailRocks||morrowTrailRocks.allows(s,x,z))&&(!tarnSurveyor||tarnSurveyorAllows(s,x,z,tarnSurveyor.ground))&&rookeryAllowed(s,x,z,rookeryOpen&&!!rookery?.gate.clear)&&meridianAllows(x,z)&&cairnDeckAllows(s,x,z)&&icePlayerAllowed(s,x,z)&&spindriftAllows(s,x,z)&&windLiftAllows(s,x,z,windLift.h)&&springAllows(s,x,z)&&threadAllows(s,x,z,threadTime)&&siltworksClear(x,z)&&canopyAllowed(s,x,z)&&(!skyrimeFirGrove||skyrimeFirGrove.clear(s,x,z))&&(!skyrimeSeracs||skyrimeSeracs.clear(s,x,z))&&(!ivoryObservatory||ivoryObservatoryClear(x,z))&&(!saltglassPier||saltglassPierAllows(s,x,z))&&(!eastSpitBeacon||saltglassBeaconClear(x,z))&&(!saltglassDunePalms||saltglassPalmsClear(x,z))&&(!saltglassAnchoredCutter||saltglassCutterClear(x,z))&&(!eastSpitArcades||saltglassArcadesAllow(x,z))&&(!fernreachCedarBanks||fernCedarClear(x,z))&&(!fernreachStonebridge||fernBridgeAllows(s,x,z))&&(!cloudrootCanopy||cloudCanopyWalkClear(x,z))&&(!kestrelJunipers||kestrelJuniperClear(x,z))&&(!kestrelWaystone||clearKestrelWaystone(x,z))&&(!opalGauges||opalGaugeClear(x,z))&&(!opalCypress||opalCypressClear(x,z))&&(!opalPier||opalPierClear(s,x,z))&&(!crownFaultOrgan||crownFaultClear(x,z))&&(!arcWindGate||windGateClear(x,z))&&(!ashwindStation||ashwindRouteAllows(x,z))&&(!arcSurveySill||sillAllows(x,z))&&(!cinderKilnQuarter||cinderKilnsClear(s,x,z))&&(!cinderFaultArch||cinderFaultArch.clear(s,x,z))&&(!cinderPrisms||cinderPrisms.clear(s,x,z))&&causewayAllows(s,x,z)&&signalDeckAllows(s,x,z)&&refugeCanAdvance(skyrimeRefuge?.site,s,x,z)&&marketAllows(marketExchange?.site,x,z)&&(!packTrain||packTrain.clear(s,x,z))&&(!cypressGrove?.root.visible||cypressGrove.clear(x,z));
   if(crosswindPin&&flying&&!aboard){
    swimming=false;
    const r=crosswindCruiseStep(state,crosswindPin,step,(x,z)=>skyLandingFor(x,z,rampY(x,z),state.y));
    state=r.s;crosswindStatus=r.mode;
    if(r.mode==='arrival'||r.mode==='blocked')cancelCrosswind(r.mode);
   }else if(aboard||flying){swimming=false;state=aboard?(frostSkiffAfloat?skiffStepUsingHull(state,input,step,t,frostSkiffHull):opalPuntAfloat?opalPuntStep(state,input,step,t):nacreSkiffAfloat?skiffStepUsingHull(state,input,step,t,nacreSkiffHull):skiffStep(state,input,step,rampY,t,saltglassAfloat?((x,z,b)=>saltglassHull(x,z,b)&&saltglassCutterClear(x,z)):cairnHullAllows)):sailStep(state,input,step,(x,z)=>skyLandingFor(x,z,rampY(x,z),state.y));}
   else{
    const level=(opalWaterAt(state.x,state.z)??morrowTarnWaterAt(state.x,state.z))?.y??WATER;
    swimming=chooseSwimming(swimming,state.y,footHeight(state.x,state.z),level);
    state=swimming?surfaceSwimStep(state,input,step,footHeight,permit,level):move(state,input,step,footHeight,permit);
   }
  }
  watershedJourney.advance(state,!flying&&!aboard&&!swimming&&morrowZone(state.x,state.z)>.58);
  if(emberQuarryJourney.advance(state,!flying&&!aboard&&!swimming&&emberBraidZone(state.x,state.z)>.6))journeyLog.complete(EMBER_QUARRY_TRAVERSED);
  if(frostSkiffAfloat&&frostPassage)frostPassage.advance(state);
  if(saltglassAfloat&&saltglassCurrentTrip)saltglassCurrentTrip.advance(state);
  if(nacreSkiffAfloat&&nacreCurrentPassage){
   nacreCurrentPassage.advance(state);
   if(nacreCurrentPassage.harpPassed())journeyLog.complete(NACRE_HARP_STRAIT);
  }
  if(!flying&&!aboard&&nacreZone(state.x,state.z)>.45){
   const bar=nacreBarLocal(state.x,state.z);
   if(Math.abs(bar.offset)<19&&bar.t>-.02&&bar.t<.095)nacreEntered=true;
   if(nacreEntered&&swimming&&Math.abs(bar.offset)<29&&bar.t>.50&&bar.t<.73)nacreSwum=true;
   if(nacreSwum&&!swimming&&Math.abs(bar.offset)<18&&bar.t>.929&&bar.t<1.018)journeyLog.complete('nacre-shell-islet-landing');
  }
  if(opalPuntAfloat&&Math.hypot(state.x-OPAL_PUNT.x,state.z-OPAL_PUNT.z)>151)journeyLog.complete('opal-punt-on-the-lake');
  stepSpeed=motionDt>.00001?Math.hypot(state.x-prevX,state.z-prevZ)/motionDt:0;hardRun=input.fast;
  if(flying){sail.rotation.z=.075*Math.sin(t*2.15)+((input.right?1:0)-(input.left?1:0))*.13;sail.position.y=.023*Math.sin(t*5.1);}
 }
 if(soundscape.isEnabled()){
  const mode=swimming?'swim':aboard?'skiff':flying?'sail':'walking';
  const shelter=(!flying&&!swimming&&(cypressGrove||canopyWalk||ashwindStation||reedwaterBlindOpen))?.66:.06;
  const q=cloudStonebrook?glassCoilLocal(state.x,state.z):null;
  const brook=q&&!flying?cloudRootBrookSound(q.u,q.v):0;
  const waterline=morrowTarnWaterAt(state.x,state.z)?.y??WATER;
  const nearWater=swimming||aboard?1:Math.max(brook,state.y<waterline+8?.85:state.y<waterline+25?.38:.04);
  soundscape.tick(dt,{mode,nearWater,shelter,speed:stepSpeed,altitude:state.y,yaw:state.yaw,
   grounded:active&&(swimming||(!aboard&&!flying&&Math.abs(state.y-footHeight(state.x,state.z))<.44))});
 }
 if(active&&!flying&&!aboard&&!swimming&&stepSpeed>.18&&Math.hypot(state.x-crownLandmark.x,state.z-crownLandmark.z)<117
   &&Math.abs(state.y-footHeight(state.x,state.z))<.39&&journeyLog.state().completed.includes('arc-sill-calibrated'))
  journeyLog.complete('arc-crown-foot-arrival');
 if(active&&!flying&&!aboard&&!swimming&&Math.hypot(state.x-saltglassLandfall.x,state.z-saltglassLandfall.z)<8
   &&Math.abs(state.y-footHeight(state.x,state.z))<1.4&&journeyLog.state().completed.includes('saltglass-crossed-east'))
  journeyLog.complete('saltglass-landfall');
 if(Math.hypot(state.x-GLASSCOIL.x,state.z-GLASSCOIL.z)<3200){
  const co=glassCoilLocal(state.x,state.z),can=active&&!aboard&&!flying;
  if(can&&!swimming&&state.y>330&&Math.hypot(co.u+998,co.v+1578)<46)
    journeyLog.complete('glasscoil-rim-footreach');
  const hasRim=journeyLog.state().completed.includes('glasscoil-rim-footreach');
  if(glassSwim({v:co.v,d:co.u+550},can?(swimming?'swimming':'walking'):'other',hasRim))
    journeyLog.complete('glasscoil-lake-shore-swim');
 }else glassSwim({v:NaN,d:NaN},'other',false);
 if(arcWindGate){
  const q=glassCoilLocal(state.x,state.z);
  if(windGateWalk(q.u,q.v,active&&!aboard&&!flying&&!swimming))
    journeyLog.complete('arc-windgate-crossed');
 }else windGateWalk(NaN,NaN,false);
 if(fernreachStonebridge){
  const q=fernBridgeLocal(state.x,state.z);
  if(fernCrossing(q.u,q.side,Math.abs(state.y-fernBridgeDeck(q.u))<.51,active&&!flying&&!aboard&&!swimming))
    journeyLog.complete('fernreach-crossed-stonebridge');
 }else fernCrossing(NaN,NaN,false,false);
 if(ivoryRimProgress?.(state,active&&!flying&&!aboard&&!swimming))journeyLog.complete('ivory-gorge-climbed');
 if(stillreedCauseway){
  const c=causewayLocal(state.x,state.z);
  if(stillreedCrossing(c.u,c.side,state.y>=causewayHeight(c.u)-.50,active&&!flying&&!aboard&&!swimming))
   journeyLog.complete('stillreed-crossed-on-foot');
 }
 if(active&&!flying&&!aboard){
  if(stillreedSignalTower){
   const q=stillreedLocal(state.x,state.z);
   if(q.u>stillreedSignal.top+1&&q.u<stillreedSignal.end-.5&&Math.abs(q.v-stillreedSignal.centre)<4.85&&state.y>stillreedSignal.y-.42)
    journeyLog.complete('stillreed-floodwatch-reached');
  }
  if(skyrimeRefuge){
   const q=refugeLocal(skyrimeRefuge.site,state.x,state.z),site=skyrimeRefuge.site;
   if(q.v> -site.l+.40&&q.v<site.l-.4&&Math.abs(q.u)<site.w-.51&&Math.abs(state.y-site.floor)<1.2)
    journeyLog.complete('skyrime-refuge-entered');
  }
  if(skyrimeTrail){
   const last=skyrimeTrail.trail.points.at(-1);
   if(Math.hypot(state.x-last.x,state.z-last.z)<8&&Math.abs(state.y-last.y)<3){
    recordMarket({...last,id:'market:-7:-9:moraine',name:'Skyrime Moraine Shelf'});
    journeyLog.complete('skyrime-moraine-reached');
   }
  }
  if(cinderTrail){
   const last=cinderTrail.trail.points.at(-1);
   if(Math.hypot(state.x-last.x,state.z-last.z)<8&&Math.abs(state.y-last.y)<2.9){
    recordMarket({...last,id:'market:5:-11:fault',name:'Cinder Fault Gallery'});
    journeyLog.complete('cinder-fault-gallery-reached');
   }
  }
  if(russetCliffTrail){
   const p=russetCliffTrail.status.endpoint;
   if(Math.hypot(p.x-state.x,p.z-state.z)<7&&Math.abs(p.y-state.y)<3)
    recordMarket({...p,id:'market:11:7:bluff',name:'Russet Bluff Lookout'});
  }
  if(marketExchange){
   const {u,v}=marketLocal(marketExchange.site,state.x,state.z);
   if(Math.abs(u)<12&&v>marketGateV+1.3&&v<24&&Math.abs(state.y-footHeight(state.x,state.z))<2.15){
    recordMarket(marketExchange.site);
    if(marketExchange.site.id==='market:5:-11')journeyLog.complete('cinder-exchange-recorded');
   }
  }
  if(caravan?.root.visible){
   const put=caravanNearest(state.x,state.z);
   if(put.distance<7.1){
    if(put.along<16)caravanCurrent=Math.max(caravanCurrent,0);
    if(caravanCurrent>=0&&put.along>=caravanCurrent&&put.along-caravanCurrent<14){
     caravanCurrent=put.along;
     if(caravanCurrent>caravanLength-7.8)journeyLog.complete('dune-caravan-finished');
    }
   }else if(put.distance>23.0)caravanCurrent=-1;
  }
  const strand=nearestRainwoodTrail(state.x,state.z);
  if(strand.distance<5.6){
   if(strand.along<15)trailProgress=Math.max(0,trailProgress);
   if(trailProgress>=0&&strand.along>=trailProgress&&strand.along-trailProgress<12.5){
    trailProgress=strand.along;
    if(trailProgress>trailMetres-9)journeyLog.complete('rainwood-trail-traversed');
   }
  }else if(strand.distance>22&&trailProgress>=0)trailProgress=-1;
  const path=iceLocal(state.x,state.z);
  if(path.s>=-16&&path.s<=4&&Math.abs(path.u)<4)underpassProgress=Math.max(underpassProgress,1);
  if(underpassProgress===1&&inIceGallery(state))underpassProgress=2;
  if(underpassProgress===2&&path.s>=iceGallery.length+5&&path.s<iceGallery.length+16&&Math.abs(path.u)<5){
   journeyLog.complete('highfold-through');underpassProgress=0;
  }
  if(path.s<-17||Math.abs(path.u)>7)underpassProgress=0;
  if(rookeryPassStarted&&rookeryOpen&&rookery?.gate.clear){
   const gate=localRookery(state.x,state.z);
   if(gate.v>dockGate+3.55&&gate.v<dockGate+27&&Math.abs(gate.u)<4.65&&state.y>walkRookeryY(gate.v)-.39){
    journeyLog.complete('rookery-through');rookeryPassStarted=false;
   }
  }
  if(windRideStarted&&windLift.h>stroke-.08&&onSkyDeck(state.x,state.z,state.y)){
   journeyLog.complete('coralglass-skydeck');windRideStarted=false;
  }
 }else if(flying||aboard){underpassProgress=0;trailProgress=-1;caravanCurrent=-1;}
 surveyorSpeed+= (stepSpeed-surveyorSpeed)*Math.min(1,dt*7.2);
 if(surveyor){
  surveyor.root.visible=followViewMode()==='third';
  if(surveyor.root.visible)surveyor.tick(state,t,dt,surveyorSpeed,hardRun,swimming);
 }
 stream();centerOuterShadow();look();atlas.update();
 const pin=atlas.target(),range=pin?Math.hypot(state.x-pin.x,state.z-pin.z):0;
 crosswindButton.hidden=!active||!flying||(!crosswindPin&&range<105);
 crosswindButton.textContent=crosswindPin?'Cancel waypoint cruise':'Cruise to Atlas waypoint';
 crosswindButton.title='B: cruise in the survey sail. Steer manually to cancel.';
 if(!legacyWeather){
  weatherSky.frame(t,camera,graphics.state().shadowSide===512);
  scene.fog.color.copy(weatherSky.fog());
  water.material.uniforms.fogColor.value.copy(weatherSky.fog());
  water.material.uniforms.skyReflection.value.copy(weatherSky.reflection());
 }
 if(coralGarden?.root.visible)coralGarden.update(t,windLift.h);
 if(threadbridge?.root.visible)threadbridge.update(threadTime);
 const turnWater=active&&!flying&&!aboard&&nearSpringWheel(state.x,state.z,state.y);
 springButton.hidden=!turnWater;springButton.textContent=springOn?'Close the spring wheel':'Open the spring wheel';
 if(springCourt?.root.visible)springCourt.spring.tick(t,dt,springOn,innerHeight);
 const turnWind=active&&!flying&&!aboard&&canTurnLift(state.x,state.z,state.y,windLift.h);
 windButton.hidden=!turnWind||Math.abs(windLift.v)>.29;
 windButton.textContent=windTarget?'Lower the wind lift':'Raise the wind lift';
 if(oryxHerd?.root.visible)oryxHerd.tick(t,state,active&&!flying);
 if(migration)migration.frame(t,dt,state,active&&!flying&&!aboard);
 if(packTrain){packTrain.root.visible=!airSurvey;if(!airSurvey)packTrain.frame(t,dt);}
 if(marketBotany)marketBotany.root.visible=!airSurvey;
 if(fernreachWhitewater)fernreachWhitewater.tick(t);
 if(saddlePlants)saddlePlants.update(state.x,state.z);
 if(ashwindStation)ashwindStation.tick(t);
 if(glassReedBanks)glassReedBanks.tick(t,state.x,state.z);
 if(crownFescue)crownFescue.tick(t,state.x,state.z);
 if(crownSteamField)crownSteamField.update(t);
 if(cloudStonebrook)cloudStonebrook.tick(t,state.x,state.z);
 if(cloudMill)cloudMill.tick(dt);
 if(cloudFernBanks)cloudFernBanks.tick(t,state.x,state.z);
 if(arcSurveySill){
  arcSurveySill.tick(t,dt,state.x,state.z);
  if(arcSurveySill.state().complete)journeyLog.complete('arc-sill-calibrated');
 }
 surveySillControl.hidden=!canAlignSurveySill();

 if(fernreachSedges)fernreachSedges.update(state.x,state.z,t,airSurvey);
 if(fernreachCedarBanks)fernreachCedarBanks.update(state.x,state.z,airSurvey);
 if(saltglassAnchoredCutter)saltglassAnchoredCutter.tick(t);
 if(eastSpitBeacon)eastSpitBeacon.tick(t,{blue:blueHour});
 if(saltglassMangrove)saltglassMangrove.useFar(airSurvey,state.x,state.z);
 if(stillreedVegetation)stillreedVegetation.update(t,graphics.state().shadowSide===512,airSurvey);
 if(stillreedBirds)stillreedBirds.update(t);
 if(stillreedCauseway)stillreedCausewayGlow(stillreedRelay.amount(t));
 if(stillreedSignalTower)stillreedSignalTower.light(stillreedRelay.amount(t));
 if(cinderVapour)cinderVapour.update(t);
 if(skyrimeFlurries)skyrimeFlurries.update(state,t,skyrimeStrength(state.x,state.z),graphics.state().pixelRatio);
 if(skyrimeFirGrove)skyrimeFirGrove.update(airSurvey||graphics.state().shadowSide===512);
 iceCandle.intensity=inIceGallery(state)&&!flying?2.2:0;
 if(highfoldStorm?.root.visible)highfoldStorm.update(t,innerHeight,state);
 if(thermalGully?.root.visible)thermalGully.update(t,innerHeight);
 const byBlind=active&&!aboard&&!flying&&nearCanopyBlind(state.x,state.z,state.y);
 canopyButton.hidden=!byBlind;
 canopyButton.textContent=reedwaterBlindOpen?'Lower the reed blind':'Raise the reed blind';
 if(canopyWalk?.root.visible)canopyWalk.update(dt,reedwaterBlindOpen);
 const bySiltWheel=active&&!aboard&&!flying&&nearSiltTurn(state.x,state.z);
 siltButton.hidden=!bySiltWheel;
 siltButton.textContent=siltActive?'Close the flume':'Open the siltworks flume';
 if(siltWheel?.root.visible)siltWheel.update(t,dt,siltActive);
 const atSurvey=active&&!aboard&&!flying&&canSurvey(fieldSite?.site,state.x,state.z,state.y);
 surveyButton.hidden=!atSurvey||recordedSurvey.has(fieldSite.site.id);
 const atThermals=active&&!aboard&&!flying&&nearThermalSurvey(state.x,state.z);
 thermalButton.hidden=!atThermals||journeyLog.state().completed.includes('whitecrown-thermals-recorded');
 if(skyReach?.root.visible)skyReach.update(t,innerHeight,skyRecorded);
 const atSky=active&&!aboard&&!flying&&nearSkyMark(state.x,state.z,state.y);
 skyButton.hidden=!atSky||skyRecorded;
 flame.scale.set(.73+.27*Math.sin(t*9.1),.81+.21*Math.sin(t*7.31+.2),.72+.23*Math.cos(t*8.35));
 const saltVesselOn=!!saltglassBoat?.root.visible;
 if(saltVesselOn){
  const q=saltglassDocks[saltglassAtPort],x=saltglassAfloat?state.x:q.x,z=saltglassAfloat?state.z:q.z,
   by=saltglassAfloat?state.bearing:saltglassBearings[saltglassAtPort];
  saltglassBoat.update(x,z,by,t,saltglassAfloat?state.vesselSpeed:0,saltglassAfloat?state.vesselRudder:0);
  water.material.uniforms.boatShell.value.set(x,z,Math.sin(by),Math.cos(by));
  water.material.uniforms.boatSeaOffset.value=saltglassBoat.root.position.y-WATER;
 }
 const vesselOn=!!skiff?.root.visible;
 if(vesselOn&&!saltVesselOn&&!nacreSkiffAfloat){
  const mooring=dockedAtCairn?cairnPort:berth;
  const x=aboard?state.x:mooring.x,z=aboard?state.z:mooring.z,by=aboard?state.bearing:dockedAtCairn?returnBearing:quay.yaw;
  skiff.update(x,z,by,t,state.vesselSpeed??0,state.vesselRudder??0);
  water.material.uniforms.boatShell.value.set(x,z,Math.sin(by),Math.cos(by));
  water.material.uniforms.boatSeaOffset.value=skiff.root.position.y-WATER;
 }
 const nacreVesselOn=!!nacreCoastSkiff?.root.visible;
 if(nacreVesselOn){
  const a=nacreSkiffDocks[nacreSkiffPort],x=nacreSkiffAfloat?state.x:a.x,z=nacreSkiffAfloat?state.z:a.z,
   bearing=nacreSkiffAfloat?state.bearing:a.bearing;
  nacreCoastSkiff.update(x,z,bearing,t,nacreSkiffAfloat?state.vesselSpeed:0,nacreSkiffAfloat?state.vesselRudder:0);
  water.material.uniforms.boatShell.value.set(x,z,Math.sin(bearing),Math.cos(bearing));
  water.material.uniforms.boatSeaOffset.value=nacreCoastSkiff.root.position.y-WATER;
 }
 water.material.uniforms.boatWet.value=+(vesselOn||saltVesselOn||nacreVesselOn);
 water.material.uniforms.saltglassWake.value=saltglassAfloat?Math.max(0,Math.min(1,(state.vesselSpeed-1.4)/17)):0;
 launch.hidden=!active||aboard;
 const canBoard=active&&!flying&&!aboard&&nearBerth(),canMoor=active&&aboard&&moorable();
 vesselButton.hidden=!(canBoard||canMoor);
 vesselButton.textContent=frostSkiffAfloat?'Moor the Frostglass skiff':!aboard&&frostSkiff&&frostSkiffCanBoard(state,frostPort)?'Board the Frostglass skiff':nacreSkiffAfloat?'Moor the Nacre skiff':!aboard&&nacreCoastSkiff&&nacreSkiffCanBoard(state,nacreSkiffPort)?'Board the Nacre skiff':opalPuntAfloat?'Moor the Opal punt':!aboard&&opalPunt&&opalPuntCanBoard(state)?'Board the Opal punt':saltglassAfloat?'Moor Saltglass skiff':aboard?(atCairnMooring()?'Moor at Cairn Watch':'Moor the skiff'):'Board the skiff';
 const markCairn=active&&!flying&&!aboard&&atCairnMark(state.x,state.z,state.y);
 cairnButton.hidden=!markCairn||cairnRecorded;
 if(cairnWatch?.root.visible)cairnWatch.marker.tick(t,cairnRecorded);
 const atMeridian=active&&!flying&&!aboard&&atMeridianWheel(state.x,state.z,state.y);
 meridianButton.hidden=!atMeridian;meridianButton.textContent=meridianAligned?'Release the rings':'Turn the rings';
 if(astrarium?.root.visible)astrarium.orrery.tick(t,dt,meridianAligned);
 const fenGate=active&&!flying&&!aboard&&atReedwaterGate(state.x,state.z,state.y);
 rookeryButton.hidden=!fenGate;rookeryButton.textContent=rookeryOpen?'Lower the reed gate':'Raise the reed gate';
 if(rookery?.root.visible)rookery.gate.tick(t,dt,rookeryOpen);
 if(reedFlock?.root.visible)reedFlock.tick(t,active?state:{...state,y:650});
 const tending=nearSignal()&&!flying&&!aboard;
 switchSignal.hidden=!active||!tending;
 switchSignal.textContent=signalOn?'Extinguish signal':'Light the signal';
 blackglassSignal?.tick(t,signalOn);
 const calibrate=active&&!flying&&!swimming&&opalGauges?opalGaugeAt(state.x,state.z):null;
 const gaugeNearby=active&&!flying&&!swimming&&!aboard&&tarnSurveyor&&tarnSurveyorCanRecord(state,tarnSurveyor.ground);
 if(nacreTalk&&(t>nacreTalkUntil||flying||swimming||aboard||Math.hypot(state.x-nacreTalk.x,state.z-nacreTalk.z)>17)){
  nacreTalk=null;marketSpeech.hidden=true;marketSpeech.textContent='';
 }
 const nearSpeaker=localNacreSpeaker();
 const nearSaltLedger=active&&!flying&&!swimming&&!aboard&&nacreSaltMarket&&nacreMarketCanRead(state,nacreSaltMarket.ledgerGround);
 const lowerGauge=active&&!flying&&!swimming&&!aboard&&emberGauge&&gaugeCanRead(state,emberGauge.ground);
 waystation.textContent=lowerGauge?(journeyLog.state().completed.includes(EMBER_GAUGE_RECORDED)?'Emberbraid waterline recorded':'E records the river gauge'):nearSaltLedger?(nacreSaltMarket.state().recorded?'Nacre tide ledger recorded':'E records the market’s tide ledger'):nearSpeaker?'E talks to the '+nearSpeaker.name.toLowerCase():gaugeNearby?(tarnSurveyor.state().recorded?'Greyglass water survey recorded':'E records the Greyglass waterline'):calibrate?(opalGauges.marked().includes(calibrate.id)?'Terrace level recorded':'E records this terrace level'):active&&kestrelWaystone&&!flying&&canTraceKestrelWaystone(state.x,state.z)?(kestrelWaystone.marked()?'Mile Arch recorded':'E traces the Mile Arch register'):active&&stillreedSignalTower&&canReachStillreedRelay(state)?(stillreedRelay.state(t).lit?'E extinguishes the causeway lamps':'E lights the causeway lamps'):active&&nearRussetScope(russetSurveyCourt?.site,state)?(takingSurvey?'E lowers the survey scope':'E looks through the survey scope'):byBlind?(reedwaterBlindOpen?'Canopy blind open':'E raises the canopy blind'):bySiltWheel?(siltActive?'Siltworks turning':'E opens the siltworks flume'):atSurvey?(recordedSurvey.has(fieldSite.site.id)?'Survey recorded: '+fieldSite.site.name:'E records '+fieldSite.site.name):atThermals?'E surveys Whitecrown’s steam terraces':atSky?(skyRecorded?'Skyshard reached':'E records the Skyshard'):turnWater?(springOn?'Brasswater spring flowing':'E opens the spring wheel'):turnWind?(Math.abs(windLift.v)>.29?'Wind lift in motion':windTarget?'E lowers the wind lift':'E raises the wind lift'):markCairn?(cairnRecorded?'Cairn Watch recorded':'E records Cairn Watch'):atMeridian?(meridianAligned?'Meridian rings aligned':'E turns the meridian rings'):fenGate?(rookeryOpen?'Reed gate clearing the boardwalk':'E raises the reed gate'):aboard?'Skiff · W/S throttle · A/D steer':canBoard?'Press F to board the skiff':tending?(signalOn?'Blackglass signal burning':'Press E to light the Blackglass signal'):discovered?'Waystation recorded: Bridgewatch Hollow':nearFire()?'Press E to record Bridgewatch Hollow':'';
 hearth.hidden=!active||flying||!nearFire()||discovered;
 water.material.uniforms.swimWake.value=swimming&&!opalWaterAt(state.x,state.z)&&!morrowTarnWaterAt(state.x,state.z)?Math.min(1,.19+stepSpeed*.17):0;
 if(swimming)water.material.uniforms.swimmer.value.set(state.x,state.z,Math.sin(state.yaw),Math.cos(state.yaw));
 if(morrowZone(state.x,state.z)>.40)setMorrowCanopyWind(t);
 if(emberBankLife)setEmberBankWind(t);
 if(emberGauge)emberGauge.tick(dt);
 if(emberHoist)emberHoist.update(t);
 if(morrowMist)morrowMist.set(t);
 if(morrowTarn)morrowTarn.tick(t);
 if(tarnSurveyor)tarnSurveyor.tick(dt);
 if(morrowFalls)morrowFalls.tick(t);
 if(nacreSaltMarket)nacreSaltMarket.tick(t);
 if(nacreRoadTravellers)nacreRoadTravellers.tick(t,dt,state.x,state.z);
 if(nacreFairwayBuoys)nacreFairwayBuoys.tick(t,state.x,state.z);
 if(nacreGannets)nacreGannets.tick(t,state.x,state.z,active&&!flying);
 if(nacreLantern)nacreLantern.update(t);
 if(opalPier)opalPier.update(t);
 if(opalReedBeds)opalReedBeds.tick(t,state.x,state.z,airSurvey);
 if(opalIbises)opalIbises.tick(t,state.x,state.z,active&&!flying&&!aboard&&!swimming);
 if(opalCypress)opalCypress.tick(t,state.x,state.z,airSurvey);
 if(opalGauges)opalGauges.tick(state.x,state.z);
 if(opalSpillways)opalSpillways.tick(t,state.x,state.z);
 if(opalRimPath)opalRimPath.tick(state.x,state.z);
 if(opalSinter)opalSinter.tick(state.x,state.z);
 const frostMask=!!frostSkiff?.root.visible;
 water.material.uniforms.frostHullMaskActive.value=+frostMask;
 if(frostSkiff){
  const a=frostSkiffAfloat?state:frostSkiffDocks[frostPort];
  frostSkiff.update(a.x,a.z,a.bearing,t,frostSkiffAfloat?state.vesselSpeed:0,frostSkiffAfloat?state.vesselRudder:0);
  if(frostMask)frostSkiff.writeHullInverse(water.material.uniforms.frostHullInverse.value);
 }
 if(opalPunt){const at=opalPuntAfloat?state:OPAL_PUNT;
  opalPunt.tick(at.x,at.z,opalPuntAfloat?state.bearing:OPAL_PUNT.yaw,t,opalPuntAfloat?state.vesselSpeed:0,opalPuntAfloat?state.vesselRudder:0);}
 if(opalLakes)opalLakes.tick(t,state.x,state.z,opalPuntAfloat?{wake:Math.min(1,Math.abs(state.vesselSpeed)*.077),yaw:state.bearing}:swimming?{wake:Math.min(1,.19+stepSpeed*.17),yaw:state.yaw}:null);
 if(kestrelRoad)kestrelRoad.tick(state.x,state.z);
 if(kestrelTalus)kestrelTalus.tick(state.x,state.z);
 if(kestrelJunipers)kestrelJunipers.tick(t,state.x,state.z,flying?state.y-rampY(state.x,state.z):0);
 if(kestrelRunnel)kestrelRunnel.tick(t,state.x,state.z);
 if(cloudFallstone)cloudFallstone.tick(t,camera,state.x,state.z);
 if(cloudFallsWay)cloudFallsWay.tick(state.x,state.z);
 if(cloudSedge)cloudSedge.tick(t,state.x,state.z,flying?state.y-rampY(state.x,state.z):0);
 oasisBreeze(t);breezeTime.value=t;water.material.uniforms.clock.value=t;sky.material.uniforms.clock.value=t;
 cascade.root.visible=Math.abs(state.z-3340)<2400;cascade.update(t,innerHeight);
 updateHorizon();updateWaterMirror();renderer.render(scene,camera);
 ui.textContent=worldPlaceName(state.x,state.z)+' · '+tiles.size+' live terrain chunks · '+Math.round(state.x)+', '+Math.round(state.z)+' m';
 requestAnimationFrame(frame);
}
function updateWaterMirror(){
 const stillreedReflector=locationOptions.get('stillreedMirror')!=='legacy'&&stillreedWater(state.x,state.z)>.64&&state.y<WATER+24;
 const inWetland=inCypressBasin(state.x,state.z)||stillreedReflector;
 const inBasin=brasswaterRadius(state.x,state.z)>.27||ochreFoldWeight(state.x,state.z)>.60;
 const quality=graphics.state();
 const longwater=longwaterMirrorAt(state.x,state.z,state.y,WATER,swimming);
 const frostMirror=frostglassMirrorAt(state.x,state.z,state.y,WATER,swimming);
 // The skiff hull sits at the waterline while the player's eyes are above
 // it. Use the actual camera elevation for this specific boat so close
 // shoreline and rigging can be reflected during first-person travel.
 const frostDeckMirror=frostSkiffAfloat&&frostglassMirrorAt(state.x,state.z,camera.position.y,WATER,false);
 if(renderURL.get('frost-wash')!=='off'&&frostglassZone(state.x,state.z)>.50){
  if(!frostSoundings)frostSoundings=makeFrostSoundings();
  if(!frostSoundingsReady&&frostSoundings.fill()){
   frostSoundingsReady=true;water.material.uniforms.frostTideSoundings.value=frostSoundings.texture;
   water.material.uniforms.frostTideReady.value=1;
  }
  const lo=frostglassLocal(state.x,state.z);
  if(lo.s>74&&lo.s<1030&&lo.v>-1050&&lo.v<-415){
   if(!frostHarborSoundings)frostHarborSoundings=makeFrostHarborSoundings();
   if(!frostHarborReady&&frostHarborSoundings.fill(4)){
    frostHarborReady=true;
    water.material.uniforms.frostHarborDepth.value=frostHarborSoundings.texture;
    water.material.uniforms.frostHarborReady.value=1;
   }
  }
 }
 water.material.uniforms.longwaterMirror.value=+longwater;
 const groundEligible=state.y>WATER+.66&&state.y<WATER+64&&(inWetland||inBasin||longwater||frostMirror);
 const wanted=locationOptions.get('mirror')!=='legacy'&&(groundEligible||frostDeckMirror)&&
  (quality.mode==='high'||(quality.mode==='auto'&&quality.shadowSide>=768&&quality.pixelRatio>=.95))&&!flying;
 water.material.uniforms.mirrorActive.value=waterMirror.refresh(renderer,scene,camera,water,t,wanted,longwater?.41:frostDeckMirror?.38:frostMirror?.30:.205)?1:0;
}
function worldPlaceName(x,z){
 const p=glassCoilLocal(x,z);
 if(Math.hypot(p.u,p.v)<3600)return 'Glasscoil Caldera';
 if(morrowZone(x,z)>.43)return 'Morrowpine Basin';
 if(nacreZone(x,z)>.46)return 'Nacre Sound';
 if(frostglassZone(x,z)>.45)return 'Frostglass Inlet';
 if(thunderglassZone(x,z)>.45)return 'Thunderglass Basin';
 if(emberBraidZone(x,z)>.48)return 'Emberbraid Fan';
 if(veilZone(x,z)>.44)return 'Veilbreak Escarpment';
 if(opalZone(x,z)>.47)return 'Opal Terraces';
 if(isKestrelGates(x,z))return 'Kestrel Gates';
 if(isCloudRootVale(p.u,p.v))return 'Cloudroot Vale';
 if(crownLocal(p.u,p.v).r<1.55)return 'Crown Cirque';
 if(p.u>7400&&p.u<69400&&Math.abs(p.v-glassArcAxis(p.u))<18500)return 'Eastern Volcanic Arc';
 const f=fernLocal(x,z);
 if(Math.abs(f.u)<2650&&Math.abs(f.v)<2750)return 'Fernreach';
 if(Math.hypot(x-SALTGLASS.x,z-SALTGLASS.z)<2950)return 'Saltglass Isles';
 if(Math.hypot(x-IVORY.x,z-IVORY.z)<2250)return 'Ivory Gorge';
 return climate(x,z).name;
}
function updateHorizon(){
 const opt=locationOptions.get('horizon');
 const enabled=opt!=='legacy'&&(opt==='wide'||state.y>200&&(flying||state.y-rampY(state.x,state.z)>110));
 if(camera.far!==(enabled?35500:3300)){camera.far=enabled?35500:3300;camera.near=enabled?.59:.38;camera.updateProjectionMatrix();}
 horizonField.update(Math.floor(state.x/TILE),Math.floor(state.z/TILE),enabled,scene.fog.color);
}
if(inspectSurveyor){surveyor=makeFrontierSurveyor();liveWorld.add(surveyor.root);surveyor.tick(state,0,0,0,false);}
stream(true);look();
if(!legacyWeather){
 weatherSky.frame(0,camera,graphics.state().shadowSide===512);
 scene.fog.color.copy(weatherSky.fog());
 water.material.uniforms.fogColor.value.copy(weatherSky.fog());water.material.uniforms.skyReflection.value.copy(weatherSky.reflection());
}
updateHorizon();updateWaterMirror();renderer.render(scene,camera);
window.frontierState=()=>({harborNetRacks:harborNetRacks?.receipt??null,harborWindCloth:harborWindCloth?.receipt??null,harborLoading:harborLoading?.receipt??null,ridgeCascade:ridgeCascade?.receipt??null,harborSeawalls:harborSeawalls?.receipt??null,lowerHarborGallery:lowerHarborGallery?.receipt??null,lowerHarbor:lowerHarbor?.receipt??null,hinterlandCedars:hinterlandCedars?.receipt??null,needleClimb:needleClimb?{...needleClimb.receipt,route:needleClimbProgress(state.x,state.z)}:null,needleLanding:needleLanding?.receipt??null,frostHullMaskActive:water.material.uniforms.frostHullMaskActive.value>0.5,frostTideRows:frostSoundings?.count()??0,frostHarborRows:frostHarborSoundings?.count()??0,frostHarborReady,frostTideReady:frostSoundingsReady,clifftopScrub:clifftopScrub?.receipt??null,frostMarineLayer:water.material.uniforms.frostMarine.value>0,frostWaterWaves:water.material.uniforms.frostWaves.value>0,chartCourt:chartCourt?{...chartCourt.receipt,distance:chartCourtDistance(state.x,state.z)}:null,quinceCourts:quinceCourts?.receipt??null,chartRelay:chartRelay?.receipt??null,sailmakersStreet:sailmakersStreet?.receipt??null,sailmakersLights:sailmakersRow?.review()??null,sailmakersRow:sailmakersRow?.receipt??null,harborDaylight:harborDaylight(state.x,state.z),coldwaterOverlook:coldwaterOverlook?.receipt??null,coldwaterHillside:coldwaterHillside?.receipt??null,coldwaterThresholdSetts:coldwaterThresholdSetts?.receipt??null,coldwaterThreshold:coldwaterThreshold?.receipt??null,coldwaterShingle:coldwaterShingle?.receipt??null,coldwaterCedars:coldwaterCedars?.receipt??null,frostglassLanternArch:frostglassLanternArch?.receipt??null,coldwaterTidalMarket:coldwaterTidalMarket?.receipt??null,coldwaterLockhouse:coldwaterLockhouse?.receipt??null,coldwaterHeadlands:coldwaterHeadlands?.receipt??null,frostSkiff:{aboard:frostSkiffAfloat,port:frostPort,passage:frostPassage?.state()??null,canBoard:!!frostSkiff&&!aboard&&frostSkiffCanBoard(state,frostPort),canMoor:frostSkiffAfloat?frostSkiffMoor(state):-1},frostQuays:frostQuays?.receipt??null,blueFaultspan:blueFaultspan?.receipt??null,thunderPines:thunderPines?.receipt??null,chalkWayhouse:chalkWayhouse?.receipt??null,gypsumScrub:gypsumScrub?.receipt??null,chalkWindow:chalkWindow?.receipt??null,emberHoist:emberHoist?{...emberHoist.receipt,phase:emberHoist.carrierPhase()}:null,emberTalus:emberTalus?.receipt??null,emberQuarryJourney:emberQuarryJourney.state(),rustspan:emberRustspan?.receipt??null,emberGauge:emberGauge?{...emberGauge.receipt,needleAngle:emberGauge.needleAngle(),canRead:gaugeCanRead(state,emberGauge.ground)}:null,emberBankLife:emberBankLife?.receipt??null,staveFishery:staveFishery?.receipt??null,staveStrata:staveStrata?.receipt??null,ridgeRest:ridgeRest?{...ridgeRest.receipt,onDeck:ridgeRestOn(state)}:null,nacreOuterHarp:nacreOuterHarp?.receipt??null,watershedJourney:watershedJourney.state(),nacreRoadTravellers:nacreRoadTravellers?{...nacreRoadTravellers.receipt,...nacreRoadTravellers.state(),near:localNacreSpeaker()?.id??null}:null,nacreTalk:nacreTalk?{id:nacreTalk.id,name:nacreTalk.name,line:nacreTalk.line}:null,nacreFairwayBuoys:nacreFairwayBuoys?{...nacreFairwayBuoys.receipt,...nacreFairwayBuoys.state()}:null,nacreCoastSkiff:{aboard:nacreSkiffAfloat,port:nacreSkiffPort,passage:nacreCurrentPassage?.state()??null,canBoard:!!nacreCoastSkiff&&!aboard&&nacreSkiffCanBoard(state,nacreSkiffPort),canMoor:nacreSkiffAfloat?nacreSkiffMoor(state):-1},nacreLanding:nacreLanding?.receipt??null,nacreSaltMarket:nacreSaltMarket?{...nacreSaltMarket.receipt,...nacreSaltMarket.state(),canRead:nacreMarketCanRead(state,nacreSaltMarket.ledgerGround)}:null,tarnSurveyor:tarnSurveyor?{...tarnSurveyor.receipt,...tarnSurveyor.state(),canRecord:tarnSurveyorCanRecord(state,tarnSurveyor.ground)}:null,morrowTrailRocks:morrowTrailRocks?.receipt??null,headwaterTrail:headwaterTrail?.receipt??null,morrowTarn:morrowTarn?.state()??null,fallbank:fallbank?.receipt??null,morrowMist:morrowMist?.state()??null,morrowFalls:morrowFalls?{...morrowFalls.receipt,...morrowFalls.state()}:null,morrowFernFloor:[...tiles.values()].reduce((t,v)=>{
 const a=v.morrowFerns;if(a){t.ferns+=a.ferns;t.pinnae+=a.pinnae;t.grass+=a.grass;t.stones+=a.stones;t.deadwood+=a.deadwood;t.compactFronds+=a.compactFronds;}return t;
 },{ferns:0,pinnae:0,grass:0,stones:0,deadwood:0,compactFronds:0}),morrowBridge:morrowBridge?{...morrowBridge.receipt,...morrowSpanLocal(state.x,state.z)}:null,morrowPines:[...tiles.values()].reduce((t,v)=>{
 const p=v.morrowPines;if(p){t.adults+=p.adults;t.young+=p.young;t.sprays+=p.sprays;t.compact+=p.compact;t.stagedStems+=p.stagedStems??0;t.sculptedSprays+=p.sculptedSprays??0;t.tarnCrowns+=p.tarnCrowns??0;}return t;
 },{adults:0,young:0,sprays:0,compact:0,stagedStems:0,sculptedSprays:0,tarnCrowns:0}),nacreGannets:nacreGannets?{...nacreGannets.receipt,...nacreGannets.state()}:null,cameraRig:{fov:camera.fov,aspect:camera.aspect},nacreShingle:[...tiles.values()].reduce((t,a)=>{
 const q=a.nacreShingle;if(q){t.flake+=q.flake;t.grass+=q.grass;}return t;
 },{flake:0,grass:0}),nacreLantern:nacreLantern?{...nacreLantern.receipt,lit:nacreLantern.lit(),canUse:nacreLanternCanUse(state,nacreLantern.ground)}:null,veilClimb:veilClimb?{...veilClimb.receipt,...veilClimbClosest(state.x,state.z)}:null,nacreGrotto:nacreGrotto?{...nacreGrotto.receipt,...grottoLocal(state.x,state.z)}:null,veilScree:[...tiles.values()].reduce((t,v)=>v.detail?.gravel===undefined?t:{slabs:t.slabs+v.detail.slabs,gravel:t.gravel+v.detail.gravel},{slabs:0,gravel:0}),veilArch:veilArch?.receipt??null,firstPersonCamera:{y:camera.position.y,waterY:(opalWaterAt(state.x,state.z)??morrowTarnWaterAt(state.x,state.z))?.y??WATER},soundscape:soundscape.state(),player:{...state},crosswind:{mode:crosswindStatus,target:crosswindPin},shadowAnchor:{key:shadowAnchorKey,distance:shadowTargetDistance},marketExchange:marketExchange?{...marketExchange.receipt,id:marketExchange.site.id,name:marketExchange.site.name,site:marketExchange.site,recorded:marketNotebook.has(marketExchange.site.id),relative:marketLocal(marketExchange.site,state.x,state.z)}:null,marketNotebook:marketNotebook.size,marketRoad:roadMarkers?.receipt??null,skyrimeFirGrove:skyrimeFirGrove?.stats??null,skyrimeSeracs:skyrimeSeracs?.stats??null,skyrimeFlurries:skyrimeFlurries?.status()??null,skyrimeRefuge:skyrimeRefuge?.stats??null,skyrimeTrail:skyrimeTrail?{...skyrimeTrail.status,recorded:marketNotebook.has("market:-7:-9:moraine")}:null,cinderKilnQuarter:cinderKilnQuarter?.stats??null,ivoryRim:ivoryRim?.cairns??0,ivoryObservatory:ivoryObservatory?.receipt??null,cinderPrisms:cinderPrisms?.status??null,cinderVapour:cinderVapour?.status()??null,cinderFaultArch:cinderFaultArch?.status??null,cinderTrail:cinderTrail?{...cinderTrail.status,recorded:marketNotebook.has('market:5:-11:fault')}:null,stillreedCauseway:stillreedCauseway?.receipt??null,stillreedBank:stillreedBank?.receipt??null,stillreedSignalTower:stillreedSignalTower?.receipt??null,stillreedRelay:{...stillreedRelay.state(t),canUse:!!stillreedSignalTower&&canReachStillreedRelay(state)},stillreedVegetation:stillreedVegetation?.status??null,stillreedBirds:stillreedBirds?.state()??null,stillreedDepthShading:water.material.uniforms.stillreedWet.value,saltglassDepthShading:water.material.uniforms.saltglassWet.value,glassCoilOrganCliffs:glassCoilOrganCliffs?.receipt??null,glassCoilShore:glassShoreBeacons?.receipt??null,glassCoilReeds:glassReedBanks?{...glassReedBanks.receipt,visibleBatches:glassReedBanks.state()}:null,glassCoilLake:{shade:water.material.uniforms.glassWater.value,soundings:!!water.material.uniforms.glassDepth.value},saltglassWake:water.material.uniforms.saltglassWake.value,saltglassPier:saltglassPier?.report??null,saltglassBeacon:eastSpitBeacon?.receipt??null,saltglassAnchoredCutter:saltglassAnchoredCutter?.receipt??null,eastSpitArcades:eastSpitArcades?.receipt??null,fernreachStonebridge:fernreachStonebridge?.receipt??null,fernreachCedarBanks:fernreachCedarBanks?{...fernreachCedarBanks.receipt,visibleDetailed:fernreachCedarBanks.visibleDetailed}:null,cinderway:cinderway?.receipt??null,arcWindGate:arcWindGate?.receipt??null,ashwindStation:ashwindStation?{...ashwindStation.receipt,time:ashwindStation.clock}:null,crownRimTrail:crownRimTrail?.receipt??null,crownFaultOrgan:crownFaultOrgan?.receipt??null,crownFescue:crownFescue?.receipt??null,crownSteamField:crownSteamField?.status()??null,cloudBridge:cloudBridge?.receipt??null,cloudPostRoad:cloudPostRoad?.receipt??null,cloudrootTerrainMaterial:cloudrootGroundRevision,opalReedBeds:opalReedBeds?{...opalReedBeds.receipt,...opalReedBeds.state()}:null,opalPunt:opalPunt?{...opalPunt.receipt,aboard:opalPuntAfloat,canBoard:!aboard&&opalPuntCanBoard(state),canMoor:opalPuntAfloat&&opalPuntCanMoor(state),fromSlip:opalPuntAfloat?Math.hypot(state.x-OPAL_PUNT.x,state.z-OPAL_PUNT.z):0}:null,opalIbises:opalIbises?{...opalIbises.receipt,...opalIbises.state()}:null,opalPier:opalPier?{...opalPier.receipt,...opalPierLocal(state.x,state.z)}:null,opalCypress:opalCypress?{...opalCypress.receipt,...opalCypress.state()}:null,opalGauges:opalGauges?{...opalGauges.receipt,calibrated:opalGauges.marked(),near:opalGaugeAt(state.x,state.z)?.id??null}:null,opalSpillways:opalSpillways?{...opalSpillways.receipt,...opalSpillways.state()}:null,opalRimPath:opalRimPath?{...opalRimPath.receipt,...opalRimPath.state(),sideDistance:opalRimSideDistance(state.x,state.z)}:null,opalSinter:opalSinter?{...opalSinter.receipt,...opalSinter.state()}:null,opalSurfaceRevision,opalLakes:opalLakes?{...opalLakes.receipt,...opalLakes.state()}:null,kestrelRoad:kestrelRoad?{...kestrelRoad.receipt,...kestrelRoad.state(),standing:kestrelRoadStanding(state.x,state.z)}:null,kestrelTalus:kestrelTalus?{...kestrelTalus.receipt,...kestrelTalus.state()}:null,kestrelWaystone:kestrelWaystone?{...kestrelWaystone.receipt,marked:kestrelWaystone.marked(),near:canTraceKestrelWaystone(state.x,state.z)}:null,kestrelJunipers:kestrelJunipers?{...kestrelJunipers.receipt,...kestrelJunipers.state()}:null,kestrelRunnel:kestrelRunnel?{...kestrelRunnel.receipt,...kestrelRunnel.state()}:null,cloudFallstone:cloudFallstone?{...cloudFallstone.receipt,...cloudFallstone.state()}:null,cloudFallsWay:cloudFallsWay?{...cloudFallsWay.receipt,visible:cloudFallsWay.visible()}:null,cloudSedge:cloudSedge?{...cloudSedge.receipt,visible:cloudSedge.visible()}:null,cloudMill:cloudMill?{...cloudMill.receipt,...cloudMill.state(),nearControl:cloudMillCanOperate(state.x,state.z)}:null,cloudFernBanks:cloudFernBanks?{...cloudFernBanks.receipt,showing:cloudFernBanks.state()}:null,cloudStonebrook:cloudStonebrook?{...cloudStonebrook.receipt,...cloudStonebrook.state()}:null,cloudrootCanopy:cloudrootCanopy?{...cloudrootCanopy.receipt,active:cloudrootCanopy.state()}:null,arcSurveySill:arcSurveySill?{...arcSurveySill.receipt,...arcSurveySill.state(),canAlign:canAlignSurveySill()}:null,saddlePlants:saddlePlants?{...saddlePlants.receipt,visibleGroups:saddlePlants.showing}:null,fernreachClimb:fernreachClimb?.receipt??null,fernreachSedges:fernreachSedges?{...fernreachSedges.receipt,visibleSegments:fernreachSedges.visibleSegments}:null,fernreachWhitewater:fernreachWhitewater?{...fernreachWhitewater.receipt,flowClock:fernreachWhitewater.flowClock}:null,saltglassDunePalms:saltglassDunePalms?.receipt??null,saltglassMangroves:saltglassMangrove?{...saltglassMangrove.receipt,detailed:saltglassMangrove.visibleDetailed}:null,saltglassFerry:{underway:saltglassAfloat,port:saltglassAtPort,canBoard:saltglassCanBoard(),canMoor:saltglassAfloat&&saltglassMooring(state)>=0},marketBotany:marketBotany?.status??null,russetScope:russetSurveyCourt?{canUse:nearRussetScope(russetSurveyCourt.site,state),zoomed:takingSurvey,fov:camera.fov}:null,russetCliffTrail:russetCliffTrail?{...russetCliffTrail.status,recorded:marketNotebook.has('market:11:7:bluff')}:null,packTrain:packTrain?.status()??null,migration:migration?.status()??null,cypress:cypressGrove?.root.visible?cypressGrove.receipt:null,canopyWalk:canopyWalk?.root.visible?{...canopyWalk.receipt,open:reedwaterBlindOpen,blindLift:canopyWalk.blind(),byBlind:nearCanopyBlind(state.x,state.z,state.y)}:null,waterMirror:waterMirror.status(),terrainLatticeCache:latticeHeightStats(),airTravelBudget:airSurvey,streaming:{fastDetail:!!streamFast,frostglassHeroTiles:streamHeroTiles,detailedCells:[...tiles.values()].filter(x=>x.detailed).length,aerialPending:aerialSwaps.length,peakSlice:streamPeakSlice,maxPending:maxStreamPending},drawnTerrainVertices:[...tiles.values()].reduce((a,q)=>a+q.mesh.geometry.attributes.position.count,0),siltworks:siltWheel?.root.visible?{...siltWheel.receipt,working:siltActive,wheelAngle:siltWheel.angle(),canTurn:nearSiltTurn(state.x,state.z)}:null,caravan:caravan?.root.visible?{...caravan.receipt,length:caravanLength,progress:caravanCurrent,nearest:caravanNearest(state.x,state.z)}:null,horizon:horizonField.receipt(),fieldSurvey:fieldSite?{...fieldSite.site,canRecord:canSurvey(fieldSite.site,state.x,state.z,state.y),recorded:recordedSurvey.has(fieldSite.site.id)}:null,surveyedFieldCount:recordedSurvey.size,whitecrown:thermalGully?.root.visible?{...thermalGully.receipt,canRecord:nearThermalSurvey(state.x,state.z)}:null,skyshard:skyReach?.root.visible?{...skyReach.receipt,onSkyDeck:skyDeckAt(state.x,state.z,state.y),recorded:skyRecorded,nearMark:nearSkyMark(state.x,state.z,state.y)}:null,view:followViewMode(),surveyor:surveyor?.root.visible?{bones:surveyor.bones,pose:surveyor.state()}:null,outerNacreLight:staveTwilight(state.x,state.z,nacreZone(state.x,state.z)),frostLook:weatherSky.current().foldClouds?'last-light':'standard',weather:legacyWeather?'legacy':weatherSky.current().id,frostSkyLayers:legacyWeather?0:weatherSky.coastalSky(),frostSkyVolume:!legacyWeather&&weatherSky.coastalVolume(),blueHour,graphics:{...graphics.state(),drawingBuffer:[renderer.domElement.width,renderer.domElement.height]},expeditions:journeyLog.state(),region:worldPlaceName(state.x,state.z),active,travelMode:aboard?'skiff':flying?'survey sail':swimming?'swimming':'walking',boatCanBoard:active&&!flying&&!aboard&&nearBerth(),boatCanMoor:active&&aboard&&moorable(),boatBerth:dockedAtCairn?cairnPort:berth,dockedAtCairn,cairnRecorded,cairn:cairnWatch?.receipt??null,cairnMoorable:aboard&&atCairnMooring(),rainwoodTrail:rainwoodMarks?.root.visible?{...rainwoodMarks.receipt,length:trailMetres,progress:trailProgress,nearest:nearestRainwoodTrail(state.x,state.z)}:null,threadbridge:threadbridge?.root.visible?{...threadbridge.receipt,onDeck:threadIsOccupied(state),motionClock:threadTime}:null,springCourt:springCourt?.root.visible?{...springCourt.receipt,on:springOn,fill:springCourt.spring.state(),nearWheel:nearSpringWheel(state.x,state.z,state.y)}:null,windGarden:coralGarden?.root.visible?{h:windLift.h,velocity:windLift.v,target:windTarget,canTurn:canTurnLift(state.x,state.z,state.y,windLift.h),onSkyDeck:onSkyDeck(state.x,state.z,state.y),...coralGarden.receipt}:null,iceGallery:iceCave?.root.visible?{inside:inIceGallery(state),local:iceLocal(state.x,state.z),...iceCave.receipt,...highfoldStorm.receipt}:null,rookeryGateOpen:rookeryOpen,rookeryGateClear:!!rookery?.gate.clear,rookery:rookery?.receipt??null,reedwaterFlock:reedFlock?.root.visible?reedFlock.state():null,meridianAligned,meridianCourt:astrarium?.receipt??null,atlas:{open:atlas.isOpen(),ready:atlas.mapReady(),gradedRoutes:atlas.visibleGraded(),exchangeRumors:atlas.rumorCount(),rumorsReady:atlas.rumorsReady(),span:atlas.span(),target:atlas.target()},liveChunks:tiles.size,residentSpanMetres:11*TILE,rootedTrees:[...tiles.values()].reduce((a,v)=>a+v.woodland.total,0),brasswaterHerd:oryxHerd?.root.visible?oryxHerd.state():null,brasswaterPalms:[...tiles.values()].reduce((a,v)=>a+(v.palms?.total??0),0),fogrootTrees:[...tiles.values()].reduce((a,v)=>a+(v.forest?.total??0),0),fogrootFerns:[...tiles.values()].reduce((a,v)=>a+(v.understory?.count??0),0),saltMeadow:[...tiles.values()].reduce((a,v)=>a.map((n,i)=>n+(v.saline?.counts[i]??0)),[0,0,0,0]),vegetationTufts:[...tiles.values()].reduce((a,v)=>a+(v.detail?.tufts??0),0),formations:[...tiles.values()].reduce((a,v)=>{a.hoodoos+=v.forms?.hoodoos??0;a.moraines+=v.forms?.moraines??0;a.karst+=v.forms?.karst??0;a.ivoryTalus+=v.forms?.ivoryTalus??0;a.fernShale+=v.forms?.fernShale??0;a.arcOutcrops+=v.forms?.arcOutcrops??0;a.cloudSchist+=v.forms?.cloudSchist??0;a.thunderSlate+=v.forms?.thunderSlate??0;return a;},{hoodoos:0,moraines:0,karst:0,ivoryTalus:0,fernShale:0,arcOutcrops:0,cloudSchist:0,thunderSlate:0}),
 signalBurning:signalOn,signalDistance:Math.hypot(state.x-station.x,state.z-station.z),waystationRecorded:discovered,hearthDistance:Math.hypot(state.x-fire.x,state.z-fire.z),outpost:outpost.receipt,cascade:cascade.receipt,entry:mode==='bridgewatch'?'Bridgewatch Hollow':crossing?'West approach to the arches':vista?'Wayfarer overlook':'Original frontier field',landmark:{...wayfarer.receipt,sceneryOnly:false,crossingIntegrated:true},visitedChunks:[...seen],originChanges,origin:[offset.x,offset.y],created:newChunks,disposed:gone,fpsTriangles:renderer.info.render.triangles});
document.documentElement.dataset.ready='true';
requestAnimationFrame(frame);
