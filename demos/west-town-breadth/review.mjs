import {buildHoverStoneRidingBowl} from "./hover-stone-riding-bowl.mjs";
import {buildHoverSouthTerrainBelt} from "./hover-south-terrain-belt.mjs";
import {buildHoverWestCoppiceHorizon} from "./hover-west-coppice-horizon.mjs";
import {buildRangeSpringCourtApproach} from "./range-spring-court-approach.mjs";
import {buildRangeSpringCourt} from "./range-spring-court.mjs";
import {makeNativeFloorGrid} from "./native-floor-grid.mjs";
import {dressGuildCivicStoneCarpet} from "./guild-civic-stone-carpet.mjs";
import {dressEastGateWeatherline} from "./east-gate-verge-weatherline.mjs";
import {buildEastGateRainSills} from "./east-gate-rain-sills.mjs";
import {buildEastGateRainhouses} from "./east-gate-caravan-rainhouses.mjs";
import {throughTownExperience} from "./wildshard-through-town-play.mjs";
import {planWestToShardbreakPrologue} from "./west-to-shardbreak-prologue.mjs";
import {planCivicEastApproach} from "./civic-east-approach.mjs";
import {buildParkSouthWatershed} from "./park-southern-watershed-reveal.mjs";
import {buildParkMeadowShoulders} from "./park-threshold-meadow-shoulders.mjs";
import {buildParkThresholdWillows} from "./park-threshold-willow-folds.mjs";
import {rebuildCrossTownWarehouseFronts} from "./cross-town-warehouse-fronts.mjs";
import {buildCrossTownWaterStops} from "./cross-town-water-stops.mjs";
import {composeCrossTownObliqueLight} from "./cross-town-oblique-light.mjs";
import {dressCrossTownRoadCourses} from "./cross-town-road-courses.mjs";
import {buildCrossTownGalleryRoofs} from "./cross-town-gallery-roofs.mjs";
import {repairWestStreetSurfaces} from "./west-street-weathered-surfaces.mjs";
import {fitGreenStreet} from "./north-south-green-street.mjs";
import {buildLivingWestTrades} from "./west-living-trades.mjs";
import {buildEastIronwashWorkstations} from "./east-ironwash-working-stations.mjs";
import {ironwashShardbreakCliff} from "./shardbreak-ironwashed-cliff.mjs";
import {buildEastForgeTerraceAwnings} from "./east-forge-terrace-awnings.mjs";
import {buildWestJunctionAfterRain} from "./west-junction-after-rain.mjs";
import {buildWestJunctionWorkingVapour} from "./west-junction-working-vapour.mjs";
import {makeWestJunctionCopperReveal} from "./west-junction-copper-reveal.mjs";
import {restoreWestJunctionStandingSeams} from "./west-junction-standing-seam-courts.mjs";
import {buildWestJunctionFlumeWheel} from "./west-junction-flume-wheel.mjs";
import {buildRangeBermCrownWoods} from "./range-berm-crown-woods.mjs";
import {makeRangeWaterlineWalk} from "./range-waterline-walk.mjs";
import {growRangeCatchwaterBanks} from "./range-catchwater-bank-gardens.mjs";
import {buildRangeSpringAqueduct} from "./range-spring-aqueduct.mjs";
import {buildRangeStoneCatchwaters} from "./range-stone-catchwaters.mjs";
import {buildOvalTimingGateSurrounds} from "./oval-timing-gate-surrounds.mjs";
import {setNorthRidingLight} from "./north-riding-light.mjs";
import {makeNorthOvalSouthLeg} from "./north-oval-south-leg.mjs";
import {buildNorthPaddockMeadowRibbons} from "./north-paddock-meadow-ribbons.mjs";
import {makeNorthStableThroughReveal} from "./north-stable-through-reveal.mjs";
import {buildNorthPastureWatershed} from "./north-pasture-watershed.mjs";
import {buildStableFieldWindbreak} from "./stable-field-windbreak.mjs";
import {buildNorthStableFieldServiceHouses} from "./stable-north-field-service-houses.mjs";
import {buildStableThresholdSaddleGate} from "./stable-threshold-saddle-gate.mjs";
import {buildParkNurseryBackGardenWoods} from "./park-nursery-back-garden-woods.mjs";
import {buildParkNurseryShelterCourts} from "./park-nursery-shelter-courts.mjs";
import {addEastRoadWatercatchRunnels} from "./east-road-watercatch-runnels.mjs";
import {addShardbreakGalleryWeatherHoods} from "./shardbreak-gallery-weather-hoods.mjs";
import {weatherBraidedWeirMasonry} from "./braided-weir-weathered-masonry.mjs";
import {buildEastRoadShoulderStonework} from "./east-road-shoulder-stonework.mjs";
import {refineEastCoppiceLeaves} from "./east-coppice-leaf-structure.mjs";
import {buildEastRoadCoppiceCanopy} from "./east-road-coppice-canopy.mjs";
import {composeCivicRevealLight} from "./civic-reveal-directional-light.mjs";
import {hangWatercourseGardens} from "./watercourse-hanging-gardens.mjs";
import {addCivicRooflineSwifts} from "./civic-roofline-swifts.mjs";
import {harmonizeCivicAvenueMaterials} from "./civic-avenue-material-family.mjs";
import {dyeMainStreetSails} from "./main-street-loom-palette.mjs";
import {crownMainStreetWithRoofLanterns} from "./main-street-roof-lanterns.mjs";
import {buildRangeWayfarerPavilions} from "./range-wayfarer-pavilions.mjs";
import {animateWardAwnings} from "./ward-awning-wind.mjs";
import {growRangeTerracedCommons} from "./range-promenade-terraced-commons.mjs";
import {replaceRangeNativeShrubCanopies} from "./range-native-shrub-canopies.mjs";
import {renovateRangePromenadeLandscape} from "./range-promenade-landscape.mjs";
import {addShardbreakWaterMotion} from "./shardbreak-water-motion.mjs";
import {planRangeGateToExerciseGrounds} from "./range-gate-to-exercise-grounds.mjs";
import {buildWestReservoirBoundaryWoods} from "./west-reservoir-boundary-woods.mjs";
import {growParkGlasshouseNursery} from "./park-glasshouse-nursery-canopies.mjs";
import {finishShardbreakCliffOutcrop} from "./shardbreak-weathered-cliff-outcrop.mjs";
import {growEastForestFloor} from "./east-grown-forest-floor.mjs";
import {resolveWildshardWorkingDistricts} from "./wildshard-working-district-presets.mjs";
import {buildSweptNorthMeadow} from "./north-oval-swept-meadow.mjs";
import {clearNorthOvalWorkingSightlines} from "./north-oval-clear-working-sightlines.mjs";
import {refineNorthOvalTurfAndHardwood} from "./north-oval-turf-and-hardwood.mjs";
import {buildNorthStableCurtainFrontages} from "./north-stable-curtain-frontages.mjs";
import {plantParkOrchardWindbreak} from "./park-east-orchard-windbreak.mjs";
import {fitParkOrchardLoam} from "./park-orchard-loam-and-meadow.mjs";
import {composeParkGardenSunbreak} from "./park-garden-sunbreak.mjs";
import {fitOrchardTerrainFolds} from "./park-orchard-terrain-folds.mjs";
import {makeParkGardenWalk} from "./park-garden-to-glasshouse-walk.mjs";
import {buildNorthOvalInfieldLandscape} from "./north-oval-infield-landscape.mjs";
import {resolveNorthOvalWorkgroundsPreset} from "./north-oval-workgrounds-preset.mjs";
import {buildStableShepherdLane} from "./stable-shepherd-lane-stone-and-hedge.mjs";
import {buildStableWorkingVergeFabric} from "./stable-working-verge-fabric.mjs";
import {useCrossZoneShadowAtlas} from "./cross-zone-shadow-atlas.mjs";
import {buildShardbreakWideCompositionLight} from "./shardbreak-wide-composition-light.mjs";
import {planShardbreakEastRoadReveal} from "./shardbreak-east-road-reveal.mjs";
import {buildEastIronwashSettlingPools} from "./east-ironwash-settling-pools.mjs";
import {buildShardbreakKeeperSwitchbacks,isNearShardbreakKeeperSwitchback} from "./shardbreak-keeper-switchbacks.mjs";
import {buildEastValleyContinuousWatershed} from "./east-valley-continuous-watershed.mjs";
import {buildShardbreakRockPocketWoodland} from "./shardbreak-rock-pocket-woodland.mjs";
import {buildShardbreakLayeredValleyAir} from "./shardbreak-layered-valley-air.mjs";
import {resolveShardbreakRidgePreset} from "./shardbreak-ridge-preset.mjs";
import {buildShardbreakRidgeKeeperHamlet} from "./shardbreak-ridge-keeper-hamlet.mjs";
import {westJunctionExperience} from "./west-junction-walk-experience.mjs";
import {buildWestJunctionLiftWorks,buildWestTowerWeatheredSignals} from "./west-junction-lift-works.mjs";
import {buildWestJunctionCollectorSwales,buildWestJunctionCleanSedges} from "./west-junction-collector-swales.mjs";
import {resolveWestJunctionPreset} from "./west-junction-environment-preset.mjs";
import {planWestJunctionWalk} from "./west-junction-approach-walk.mjs";
import {buildWestJunctionApproachFabric} from "./west-junction-approach-fabric.mjs";
import {buildWestJunctionShelterbelt} from "./west-junction-shelterbelt.mjs";
import {buildWestJunctionServiceGround} from "./west-junction-service-ground.mjs";
import {buildWestJunctionPressureYards} from "./west-junction-pressure-yards.mjs";
import {PARK_GROUNDS_PRESET,resolveParkGroundsPreset} from "./park-grounds-preset.mjs";
import {buildParkOrchardProcession} from "./park-orchard-procession.mjs";
import {buildHoverYardSpectatorCourts} from "./hover-yard-spectator-courts.mjs";
import {buildHoverYardEastWorklanes} from "./hover-yard-east-worklanes.mjs";
import {buildParkRainGlass} from "./park-rain-glass.mjs";
import {buildParkPropagationYards} from "./park-propagation-yards.mjs";
import {buildRangeCoppiceSkyline} from "./range-coppice-skyline.mjs";
import {STABLE_BREADTH_PRESET,resolveStableBreadthPreset,stableTrackExperience} from "./stable-breadth-preset.mjs";
import {buildRangeLanternSoffit} from "./range-lantern-soffit.mjs";
import {buildStablePastureSightlines} from "./stable-pasture-sightlines.mjs";
import {buildRangeWindbreakElms} from "./range-windbreak-elms.mjs";
import {buildShardbreakKeepersStairs} from "./shardbreak-keepers-stairs.mjs";
import {buildShardbreakDolomite} from "./shardbreak-dolomite.mjs";
import {buildHarvestTerraces} from "./harvest-terraces.mjs";
import {buildRoundedVergePlanting} from "./rounded-verge-planting.mjs";
import {buildStableDressedThresholdPiers} from "./stable-dressed-threshold-piers.mjs";
import {buildStablePaddockGroundcloth} from "./stable-paddock-groundcloth.mjs";
import {buildStableFieldCommons} from "./stable-field-commons.mjs";
import {CIVIC_WATERCOURSE_PRESET,resolveCivicPlayablePreset} from "./civic-playable-preset.mjs";
import {ageCivicPumpMasonry} from "./civic-pump-masonry.mjs";
import {hangCivicDyersVaults} from "./civic-dyers-vaults.mjs";
import {buildWestWorkingPorches} from "./west-working-porches.mjs";
import {fitCivicStoneRainline} from "./civic-stone-rainline.mjs";
import {planWestCivicWatercourse} from "./west-civic-watercourse-walk.mjs";
import {shadeCivicBeaconStonework} from "./civic-beacon-stonework.mjs";
import {buildCivicArmillaryBeacon} from "./civic-armillary-beacon.mjs";
import {buildWatercourtKeepersCeramics} from "./watercourt-keepers-ceramics.mjs";
import {buildBasinWideWeatherSky} from "./basin-wide-weather-sky.mjs";
import {buildShardbreakCrestAndSaddle} from "./shardbreak-crest-and-saddle.mjs";
import {paintWatercourtQuayStone} from "./watercourt-quay-stone.mjs";
import {rangeFootpathExperience,findRangeFootpathOccupancy} from "./watercourt-range-footpath.mjs";
import {composeWatercourtRangeReveal} from "./watercourt-range-reveal.mjs";
import {buildRangeQuayWoodedAvenue} from "./range-quay-wooded-avenue.mjs";
import {buildGuildArrivalCourtyards} from "./guild-arrival-courtyards.mjs";
import {buildCivicSurveyBridge} from "./civic-survey-bridge.mjs";
import {buildWatercourtCoveredQuays} from "./watercourt-covered-quays.mjs";
import {buildWatercourtBankGardens} from "./watercourt-bank-gardens.mjs";
import {buildEastValleyTerraceOrchards} from "./east-valley-terrace-orchards.mjs";
import {buildCivicMeridianInlay} from "./civic-meridian-inlay.mjs";
import {buildCivicGatehouseLanternRoofs} from "./civic-gatehouse-lantern-roofs.mjs";
import {buildCivicCloudCeiling} from "./civic-cloud-ceiling.mjs";
import {buildCivicCourtPlanes} from "./civic-court-planes.mjs";
import {buildCivicBeaconCistern} from "./civic-beacon-cistern.mjs";
import {buildMarketWorkingWindows} from "./market-working-windows.mjs";
import {buildCivicCanopyCourts} from "./civic-canopy-courts.mjs";
import {buildRangeTrialRails} from "./range-trial-rails.mjs";
import {buildRangeTrialObserverGallery} from "./range-trial-observer-gallery.mjs";
import {buildRangeGardenSeats} from "./range-garden-seats.mjs";
import {buildRangeBermErosion} from "./range-berm-erosion.mjs";
import {buildRangeMeadowIslands} from "./range-meadow-islands.mjs";
import {buildParkConservatoryWorkingFloor} from "./park-conservatory-working-floor.mjs";
import {buildParkFallowMeadow} from "./park-fallow-meadow.mjs";
import {buildParkNurseryGardenRows} from "./park-nursery-garden-rows.mjs";
import {buildParkPropagationBeds} from "./park-propagation-beds.mjs";
import {buildEastFurnaceServiceCourts} from "./east-furnace-service-courts.mjs";
import {buildEastRoadLaminatedStone} from "./east-road-laminated-stone.mjs";
import {buildNorthernOvalOverlooks} from "./northern-oval-overlooks.mjs";
import {buildNorthernCoppiceBands} from "./northern-coppice-bands.mjs";
import {buildNorthernRidgeFirSprays} from "./northern-ridge-fir-sprays.mjs";
import {buildShardbreakRunnelPlants} from "./shardbreak-runnel-plants.mjs";
import {buildShardbreakEscarpmentRelief} from "./shardbreak-escarpment-relief.mjs";
import {buildBraidedWeirChannel} from "./braided-weir-channel.mjs";
import {stageShardbreakSpillwayPools} from "./shardbreak-spillway-pools.mjs";
import {addShardbreakSpillwayAir} from "./shardbreak-spillway-air.mjs";
import {buildShardbreakSpillAprons} from "./shardbreak-spill-aprons.mjs";
import {buildWestJunctionSedges} from "./west-junction-sedges.mjs";
import {buildJunctionCrosslight} from "./junction-crosslight.mjs";
import {buildJunctionDeckBearings} from "./junction-deck-bearings.mjs";
import {buildJunctionLiftHeadhouse} from "./junction-lift-headhouse.mjs";
import {buildWestJunctionCatchment} from "./west-junction-catchment.mjs";
import {buildWestReservoirRavine} from "./west-reservoir-ravine.mjs";
import {buildNorthRidgeLithology} from "./north-ridge-lithology.mjs";
import {buildWestReservoirFootslopes} from "./west-reservoir-footslopes.mjs";
import {buildJunctionRoofWeatherdeck} from "./junction-roof-weatherdeck.mjs";
import {buildJunctionReservoirApron} from "./junction-reservoir-apron.mjs";
import {buildJunctionBridgeTrusses} from "./junction-bridge-trusses.mjs";
import {buildJunctionTankFabric} from "./junction-tank-fabric.mjs";
import {buildWestTowerCrown} from "./west-tower-crown.mjs";
import {buildNorthernRidingMeadow} from "./north-riding-meadow.mjs";
import {buildNorthCourseSawtooth} from "./north-course-sawtooth.mjs";
import {buildMoversCourseMaterials} from "./movers-course-materials.mjs";
import {buildPaddockOakCrowns} from "./paddock-oak-crowns.mjs";
import {buildNorthCourseGround} from "./north-course-ground.mjs";
import {buildNorthCourseStartHall} from "./north-course-start-hall.mjs";
import {buildRangeTrialVerge} from "./range-trial-verge.mjs";
import {scanTrialVerge} from "./range-trial-verge-support.mjs";
import {buildZoneMorningAir} from "./zone-morning-air.mjs";
import {buildStablePaddockThreshold} from "./stable-paddock-threshold.mjs";
import {buildRangeTrialFabric} from "./range-trial-fabric.mjs";
import {buildNorthPastureFabric} from "./north-pasture-fabric.mjs";
import {scanNorthPastureGround} from "./north-pasture-support.mjs";
import {buildRangeEasternFolds} from "./range-eastern-folds.mjs";
import {buildRangeLandingStoneSpread} from "./range-landing-stone-spread.mjs";
import {buildRangeSouthEscarpment} from "./range-south-escarpment.mjs";
import {buildRangeRainGardens} from "./range-rain-gardens.mjs";
import {rebuildHoverYardSurface} from "./hover-yard-surface.mjs";
import {rebuildParkLaunchWallFacing} from "./park-launch-wall-facing.mjs";
import {buildParkOrchardWindbreak} from "./park-orchard-windbreak.mjs";
import {buildParkMeadowBasin} from "./park-meadow-basin.mjs";
import {buildParkConservatory} from "./park-conservatory.mjs";
import {buildEastEdgePlanting} from "./east-edge-planting.mjs";
import {shadeShardbreakPortalInterior} from "./shardbreak-portal-interior.mjs";
import {installShardbreakPassage} from "./shardbreak-passage.mjs";
import {fitShardbreakWeather} from "./shardbreak-weather.mjs";
import {buildEastWaterArch} from "./east-water-arch.mjs";
import {buildCliffCistern} from "./cliff-cistern.mjs";
import {dressGuildStreetLimePlaster} from "./guild-street-lime-plaster.mjs";
import {rebuildGuildShopfronts} from "./guild-rebuilt-shopfronts.mjs";
import {buildGuildMarketStreet} from "./guild-market-street.mjs";
import {buildPumpWorkroom} from "./pump-workroom.mjs";
import {buildBasinCatchment} from "./basin-catchment.mjs";
import {buildWorkingWatercourt} from "./working-watercourt.mjs";
import {mountWatercourtWalk} from "./watercourt-walk.mjs";
import {buildMarketBasin} from "./market-basin.mjs";
import {buildArrivalExchangeCanopies} from "./arrival-exchange-canopies.mjs";
import {surfaceGatePavedLandings} from "./gate-paved-landings.mjs";
import {buildWorkingFrontHoods} from "./working-front-hoods.mjs";
import {buildGateHorizonGroves} from './gate-horizon-groves.mjs';
import {hangMarketStreetSails} from './market-street-sails.mjs';
import {fitGateWorkyardRoofs} from './gate-workyard-roofs.mjs';
import {dressSouthBlindTurn,knitNorthBackLane} from './back-lane-works.mjs';
import {surf as apronSurf} from './rebuilt-block.mjs';
import {layWaterworksApron} from './exchange-records-water-apron.mjs';
import {drafter as servicePierDraft} from './rebuilt-block.mjs';
import {fitServiceCornerPier} from './service-dye-corners.mjs';
import {joinSouthCrossCraftCourt} from './south-cross-craft-fronts.mjs';
import {fitEastShoulderDrains} from "./east-shoulder-drains.mjs";
import {fitEastYardEaves} from "./east-yard-eaves.mjs";
import {layRangeCourtStonework} from "./range-court-stonework.mjs";
import {plantParkGateBanks} from "./park-gate-garden-banks.mjs";
import {fitCrossLanePumpWorks} from "./cross-lane-pump-works.mjs";
import {buildNorthwestCurtainApron} from './northwest-curtain-apron.mjs';
import {fitWestMarketCarriageway} from './west-market-carriageway.mjs';
import {fitMarketFrontageShelves} from './market-frontage-shelves.mjs';
import {buildStableEastPassage} from './stable-east-passage.mjs';
import {buildEastWoodlandVerge,easeEastWoodlandRoad} from './east-woodland-verge.mjs';
import {joinMoversDispatchRoad,buildMoversDispatchFeet} from './movers-dispatch-approach.mjs';
import {buildStableLaneLoft,shapeStablePasture} from './stable-lane-and-pasture.mjs';
import {openCivicMarket} from './civic-open-market.mjs';
import {buildRangeLandingStructures, surfaceRangeLanding} from './range-landing-structures.mjs';
import {hangMarketAxis,surfaceMarketAxis,finishCivicCollar} from './market-civic-axis.mjs';
import {buildGateRoadReaches} from './gate-road-reaches.mjs';
import {buildGateFoothillFolds} from './gate-foothill-folds.mjs';
import {buildApproachCuttings} from './approach-cuttings.mjs';
import {fitRangeCivicFabric} from './range-civic-fabric.mjs';
import {rebuildGateLandingSilhouettes} from './gate-landing-silhouettes.mjs';
import {fitTownStreetStitches} from './town-street-stitches.mjs';
import {rebuildAlleyWorkEdges,fitAlleyStreetFabric} from './alley-work-edges.mjs';
import {rebuildWeighDyeReturns,seatWeighDyeAprons} from './weigh-dye-returns.mjs';
import {buildMarketGardenCorners} from './market-garden-corners.mjs';
import {fitPumpPressureGallery,fitServiceCanopy} from './working-corner-vaults.mjs';
import {fitCornerWorkEdges} from './corner-work-edges.mjs';
import {fitMercersCutthrough} from './mercers-cutthrough.mjs';
import {preflightPortraitFacades} from "./portrait-facade-preflight.mjs";
import {buildTradeRouteLandmarks} from "./trade-route-landmarks.mjs";
import {buildStreetWeatherRooms} from './street-weather-rooms.mjs';
import {buildParkSouthWeatherRoof} from './park-drying-arcades.mjs';
import {drafter as arcadeDrafter,prism as arcadePrism} from './rebuilt-block.mjs';
import {joinClothCourtGround} from './cloth-court-ground-join.mjs';
import {layMarketStreetSaddles} from './market-street-saddles.mjs';
import {fitGuildRoofHall} from './market-roof-halls.mjs';
import {fitMarketEastWorkrooms} from './market-east-workrooms.mjs';
import {mainStreetCorner,clipArmsNativeCorner} from './main-street-corner-cuts.mjs';
import {tag as findSourceLot} from './rebuilt-block.mjs';
import {fitMainStreetPaving} from './main-street-worn-paving.mjs';
import {buildMarketCornerBearings} from './market-corner-bearings.mjs';
import {fitCivicCourtBounce} from './civic-court-bounce.mjs';
import {renovateRookUpperStreet} from './market-upper-fronts.mjs';
import {rebuildNorthCourtGranary} from './north-court-granary.mjs';
import {joinParkCurtainLandings} from "./park-curtain-landings.mjs";
import {joinMoversExteriorFootings} from './movers-joined-exteriors.mjs';
import {fitTradeWeatherShelters} from "./trade-weather-shelters.mjs";
import {fitSkyLitGlazing} from "./sky-lit-glazing.mjs";
import {fitContinuousFooting} from "./continuous-footing.mjs";
import {coachCourtCourses} from './market-coach-interfaces.mjs';
import {shapePlantedApproaches} from './planted-approach-edges.mjs';
import {fitThresholdSeams} from './threshold-seams.mjs';
import {workingStreetThresholds} from './working-street-joins.mjs';
import {finishEastAlleyBearings} from './north-alley-east-bearings.mjs';
import {finishNorthAlleyCistern} from './north-alley-cistern-wall.mjs';
import {rebuildNorthAlleyJoiners} from './north-alley-joiners.mjs';
import {rebuildMarketServiceElevations} from './market-service-elevations.mjs';
import {fitTownSurfaceFabric} from './town-surface-fabric.mjs';
import {joinRopeWheelwrightBeds} from "./rope-wheelwright-beds.mjs";
import {fitSouthCrossWashCourt} from "./south-cross-wash-court.mjs";
import {fitSouthCrossYardPaving} from "./south-cross-working-returns.mjs";
import {fitMarketWorkingLofts} from "./market-working-lofts.mjs";
import {fitSouthernGateFabric} from "./southern-gate-fabric.mjs";
import {paintStableCartway} from './stable-cartway-skin.mjs';
import {paintNorthwestCourt} from './northwest-court-floor.mjs';
import {renewStablePaddock} from "./stable-paddock-approach.mjs";
import {bedNorthDeliveryLane} from './north-service-bearings.mjs';
import {finishStreetJunctionGround} from './street-junction-ground.mjs';
import {fitCrossLaneSaddle} from './cross-lane-saddle.mjs';
import {finishRangeMoversGround} from './range-movers-ground.mjs';
import {reauthorMoversPiers} from './movers-full-piers.mjs';
import {seatWeighHouseLane} from "./weigh-house-lane.mjs";
import {seatMoversDeliveryRunoff} from "./movers-delivery-runoff.mjs";
import {buildWestRoadShoulders} from "./west-road-shoulders.mjs";
import {buildWestRidgeHorizon} from "./west-ridge-horizon.mjs";
import {fitJoineryWorkApron} from "./joinery-work-apron.mjs";
import {joinExchangeSouthStreet} from "./exchange-south-street-join.mjs";
import {sculptCivicObelisk} from './civic-obelisk-works.mjs';
import {sculptWestScrambleStrata} from './west-scramble-strata.mjs';
import {groundArmoryCourtLinks} from './armory-court-links.mjs';
import {seatParkLoggiaApron} from './park-loggia-apron.mjs';
import {resurfaceGateApproaches} from './gate-approach-fabric.mjs';
import {joinRangeGateShoulders} from './range-gate-shoulder-joins.mjs';
import {laySailhouseSills} from './sailhouse-attic.mjs';
import {replaceArmoryLoadingCourt} from './armory-loading-court.mjs';
import {joinNorthDrainCourt} from './north-drain-court.mjs';
import {fitRangeCartSaddle} from './range-cart-saddle.mjs';
import {groundStableCornerSaddles} from './stable-corner-saddles.mjs';
import {growWestQuarryMargins} from './west-quarry-regrowth.mjs';
import {giveWestOutworksSurface} from './west-outworks-surface.mjs';
import {finishWestGateCarriageway} from './west-gate-carriageway.mjs';
import {groundTownStreetLinks} from './town-street-links.mjs';
import {finishSouthExchangeFootways} from './south-exchange-footways.mjs';
import {rebuildNorthLaneCorner} from './north-lane-corner.mjs';
import {finishRangeBermFootway} from './range-berm-footway.mjs';
import {growParkVerge} from './park-meadow-verges.mjs';
import {fitRangeBerm} from './range-berm.mjs';
import {finishRangeGardenFloor} from './range-garden-floor.mjs';
import {rebuildRangeShadeGrove} from './range-shade-grove.mjs';
import {restoreRangeShrubs} from './range-shrub-forms.mjs';
import {restoreRangeWayfinding} from './range-wayfinding.mjs';
import {fitWallFootings} from './street-wall-footings.mjs';
import {fitMarketCrossCourts} from "./market-cross-courts.mjs";
import {remakeCivicLanterns} from "./civic-lanterns.mjs";
import {dressServiceBoardFaces} from "./service-board-fronts.mjs";
import {renovateArmsEast} from "./arms-east-return.mjs";
import {joinPumpHouseNorthStreet} from './pump-north-front.mjs';
import {groundInnerFronts} from './inner-fronts.mjs';
import {groundServiceSills} from './service-sills.mjs';
import {renovateTinkerEast} from "./tinker-east-return.mjs";
import {joinMoversRoadmouth} from "./movers-roadmouth.mjs";
import {fitRangeFootways} from "./range-footways.mjs";
import {fitStableCanopy} from "./stable-gate-canopy.mjs";
import {fitParkVault} from './park-gate-vault.mjs';
import {groundLeaseWorkCourts} from './lease-work-courts.mjs';
import {fitEastRoadSeam} from './east-road-seam.mjs';
import {paveNorthReturnShoulders} from './north-return-shoulders.mjs';
import {paveMarketWorkLanes} from './market-lane-floor.mjs';
import {renovateMarketLaneReturns} from './market-lane-returns.mjs';
import {groundEastGateVerge} from './east-gate-verges.mjs';
import {paveEastThreshold} from './east-threshold-setts.mjs';
import {fitEastGateMasonry} from './east-gate-masonry.mjs';
import {finishWardCourts} from './ward-court-surfaces.mjs';
import {layMoversReturns} from './movers-return-setts.mjs';
import {fitEastShoulders} from './east-shoulders.mjs';
import {fitServiceBoardBacks} from './service-board-backs.mjs';
import {rebuildRangeYardHouse} from './range-yard-house.mjs';
import {fitParkSideCourt} from './park-side-court.mjs';
import {fitSouthWardLane} from './south-ward-lane.mjs';
import {rebuildSouthWardHouse} from './south-ward-houses.mjs';
import {fitMarketAprons} from './market-aprons.mjs';
import {fitRangeGateThroat} from './range-gate-throat.mjs';
import {rebuildMarketHouseReturns} from './market-house-returns.mjs';
import {fitNorthYardFloor} from './north-yard-floor.mjs';
import {rebuildNorthServiceHouses} from './north-service-houses.mjs';
import {joinExteriorWallWalks} from './wall-walk.mjs';
import {fitWallDrains} from './wall-drains.mjs';
import {buildCurtainBatteredToes} from "./curtain-battered-toes.mjs";
import {rebuildCurtainHouses,buildCurtainWorkLanes} from './curtain-houses.mjs';
import {rebuildMoversTrade} from './movers-trade.mjs';
import {rebuildSouthCrossReturns} from './south-cross-returns.mjs';
import {fitCourtLinks} from './court-link.mjs';
import {rebuildRangeVerge} from './range-verge.mjs';
import {rebuildMarketRoofs} from './market-roofs.mjs';
import {makeTownContactLight} from './town-contact-light.mjs';
import {fitCivicSquare} from './civic-square.mjs';
import {rebuildNorthwestLanes} from './northwest-lanes.mjs';
import {renovateWestArrival} from './west-arrival.mjs';
import {renovateCivicGatehouses} from './civic-gatehouses.mjs';
import {renovateMainStreet} from './main-street.mjs';
import {checkTownWalk,mountTownWalkReview,townWalkSeat,townWalkStops} from './town-walk.mjs';
import {renovateStableYard} from './stable-yard-renovation.mjs';
import {rebuildRangeWatercourt} from './range-watercourt.mjs';
import {rebuildMoversYard} from './movers-yard.mjs';
import {tuneWardLight} from './ward-light.mjs';
import {anchorWardLandmarks} from './ward-landmarks.mjs';
import {crownParkThreshold, rebuildParkGate, rebuildSouthWard} from './rebuilt-block.mjs';
import {scoutWeakLaneViews} from './weak-lanes-audit.mjs';
import {relayServiceSetts} from './service-setts.mjs';
import {refitPerimeterHouses} from './perimeter-houses.mjs';
import {fitMoversPorches} from './movers-porches.mjs';
import {weatherExteriorAprons} from './wall-verges.mjs';
import {exteriorSkylineAudit} from './outer-skyline-audit.mjs';
import {carveWallSupports} from './wall-buttresses.mjs';
import {plantVergeTerraces} from './verge-terraces.mjs';
import {refurbishYardFronts} from './yard-fronts.mjs';
import {reviewRouteContinuity} from './review-routes.mjs';
import {weatherDistrictPlaster} from './plaster-districts.mjs';
import {seedCourtTrees} from './court-trees.mjs';
import {traceNarrowAlleyFaces} from './alley-sightlines.mjs';
import {buildRecessedBays} from './recessed-bays.mjs';
import {stageEastOutside} from './east-outside.mjs';
import {buildEastIronwoodFolds} from './east-ironwood-folds.mjs';
import {dressGateJambs} from './gate-work.mjs';
import {dressPlazaEdges} from './plaza-shelters.mjs';
import {fitTownThresholds} from './thresholds.mjs';
import {cornerSightlines} from './corner-sightlines.mjs';
import {articulateResidentialRoofs} from './residential-roofs.mjs';
import {dressInnerCourts} from './inner-courts.mjs';
import {finishStreetFabric} from './street-fabric.mjs';
import {finishCurtains} from './curtain-walls.mjs';
import {refitHousingCorners} from './residential-corners.mjs';
import {landscapeParkLawns} from './park-lawns.mjs';
import {dressStableCourt} from './stable-court.mjs';
import {dressStreetReturns} from './street-returns.mjs';
import {finishRoofline} from './roofline.mjs';
import {finishStreetWalls} from './street-walls.mjs';
import {streetSightlines} from './street-sightlines.mjs';
import {lotSweep} from './lot-sweep.mjs';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {dressGateLinks} from './gate-links.mjs';
import {dressOuterVerges} from './outer-verges.mjs';
import {finishTownEnvelopes} from './envelopes.mjs';
import {furnishCivicCourt} from './civic.mjs';
import {dressFrontages} from './frontages.mjs';
import {seatWorkStreets} from './seated-work-streets.mjs';
import {fitCrossAndParkStonework} from './cross-and-park-stonework.mjs';
import {buildGateRainBanks,wearWestEntrance} from './gate-rain-banks.mjs';
import {parkGroveRenewalBeds,buildParkGrove,fitFarrierWeatherRoof} from './park-grove-farrier-roof.mjs';
import {poses} from './poses.mjs';
import {renovateApproaches} from './approaches.mjs';
const renderer=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.02;
renderer.setSize(innerWidth,innerHeight,false);renderer.setPixelRatio(1);document.body.append(renderer.domElement);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;
const scene=new T.Scene();
scene.background=new T.Color('#adbec8');scene.fog=new T.Fog('#b5c1bc',86,225);
const camera=new T.PerspectiveCamera(61,innerWidth/innerHeight,.045,330);
const env=new RoomEnvironment(),pmrem=new T.PMREMGenerator(renderer);
scene.environment=pmrem.fromScene(env,.11).texture;scene.environmentIntensity=.31;env.dispose();pmrem.dispose();
scene.add(new T.HemisphereLight('#c7d7e8','#a59a87',1.11));
const sun=new T.DirectionalLight('#fff0d8',2.18);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.026;
Object.assign(sun.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.5,far:105});sun.shadow.camera.updateProjectionMatrix();
scene.add(sun,sun.target);
const gltf=await new GLTFLoader().loadAsync('../baseline/range-landscape-WIP.glb');
const base=gltf.scene;base.name='Verified W0b Range predecessor';scene.add(base);scene.updateMatrixWorld(true);
const floor=[];
base.traverse(o=>{
 if(!o.isMesh)return;
 o.receiveShadow=true;o.castShadow=true;
 // A deliberately ground-height ray skips house roofs, gates and canopies.
 floor.push(o);
});
const ray=new T.Raycaster();
const down=new T.Vector3(0,-1,0), top=new T.Vector3();
const legacyFloorY=(x,z)=>{
 ray.set(top.set(x,.63,z),down);ray.far=1.0;
 return ray.intersectObjects(floor,false)[0]?.point.y??null;
};
const floorIndex=makeNativeFloorGrid(floor);
const floorY=new URLSearchParams(location.search).has("legacy-floor-review")?legacyFloorY:floorIndex.floorY;
window.nativeFloorGridReview=(x,z)=>{
 const authored=floorY(x,z),legacy=legacyFloorY(x,z);
 return {authored,legacy,exact:authored===legacy,grid:floorIndex.receipt()};
};
const b0=new T.Box3().setFromObject(base,true);
const opt=resolveNorthOvalWorkgroundsPreset(resolveShardbreakRidgePreset(resolveWestJunctionPreset(await resolveParkGroundsPreset(await resolveStableBreadthPreset(await resolveCivicPlayablePreset(resolveWildshardWorkingDistricts(location.search)))))));
if(opt.has("civic-market-reveal")){
 for(const flag of ["arrival-play","watercourt-play","stable-play","park-orchard-play","west-junction-play"]){
  if(opt.has("west-living-walk")&&(flag==="arrival-play"||flag==="watercourt-play"))continue;
  opt.delete(flag);
 }
}
if([CIVIC_WATERCOURSE_PRESET,STABLE_BREADTH_PRESET,PARK_GROUNDS_PRESET].includes(opt.get("preset"))){
 const touchFit=document.createElement("style");
 touchFit.textContent=`
  :is([aria-label="Watercourt walk controls"],[aria-label="North Stable walk controls"],[aria-label="Park orchard walk controls"]){bottom:max(12px,env(safe-area-inset-bottom,12px)) !important;}
  :is([aria-label="Watercourt walk controls"],[aria-label="North Stable walk controls"],[aria-label="Park orchard walk controls"]) button{min-width:44px;min-height:44px;box-sizing:border-box;font:inherit;}
  :is([aria-label="Watercourt walk controls"],[aria-label="North Stable walk controls"],[aria-label="Park orchard walk controls"]) > div:first-child{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px;}
  :is([aria-label="Watercourt walk controls"],[aria-label="North Stable walk controls"],[aria-label="Park orchard walk controls"]) > div:first-child > button:nth-child(-n+2){grid-column:span 2;}
 `;
 touchFit.textContent+=`
   :is([aria-label="North Stable walk controls"],[aria-label="Park orchard walk controls"])>div:first-child>button:first-child{grid-column:1/-1;}
  :is([aria-label="North Stable walk controls"],[aria-label="Park orchard walk controls"]) button[hidden]{display:none;}
 `;
 document.head.append(touchFit);
}
const eastOutside=opt.has('east-outside');
const blockStudy=opt.has('block-study');
const blockLook=opt.get('block-study');
const joinedWalk=blockLook==='town-walk';
// Survey before any other review decorator can change donor visibility or material side.
const parkGateBankLayer=joinedWalk&&opt.has('park-gate-garden-banks')?new T.Group():null;
const parkGateBanks=parkGateBankLayer?plantParkGateBanks({base,scene:parkGateBankLayer,floorY}):null;
const eastYardEavesLayer=joinedWalk&&opt.has('east-yard-eaves')?new T.Group():null;
const eastYardEaves=eastYardEavesLayer?fitEastYardEaves({base,scene:eastYardEavesLayer,floorY}):null;
const eastShoulderDrains=eastYardEavesLayer?fitEastShoulderDrains({base,scene:eastYardEavesLayer,floorY}):null;
const eastRoofJoins=joinedWalk&&opt.has('east-roof-joins');
const mainRenovation=joinedWalk&&opt.has('main-street');
const rangeVerge=joinedWalk&&opt.has('range-verge');
const courtLinkMode=joinedWalk&&opt.has('court-links');
const southCross=joinedWalk&&opt.has('south-cross');
const civicEast=joinedWalk&&opt.has('civic-east');
const westArrival=joinedWalk&&opt.has('west-arrival');
const northwestLanes=joinedWalk&&opt.has('northwest-lanes');
const joinedSurvey=joinedWalk||opt.has('town-walk-views');
const stableYard=blockLook==='stable-yard'||joinedWalk;
const replacedInWalk=new Set([12,14,15,18,19,22,26,27,28,29,30,32,33,34,35,38,39,41,42,43]);
if(joinedWalk&&opt.has('range-yard-house'))replacedInWalk.add(44);
if(mainRenovation)for(const n of [3,4,5])replacedInWalk.add(n);
if(northwestLanes)for(const n of [10,11,13])replacedInWalk.add(n);
if(southCross)for(const n of [36,37])replacedInWalk.add(n);
if(joinedWalk&&opt.has('market-house-returns'))for(const n of [23,25])replacedInWalk.add(n);
 if(joinedWalk&&opt.has('north-alley-joiners'))replacedInWalk.add(24);
if(joinedWalk&&opt.has('south-ward-houses'))replacedInWalk.add(40);
if(joinedWalk&&opt.has('north-service-houses'))for(const n of [17,21])replacedInWalk.add(n);
const granaryMode=joinedWalk&&opt.has('north-court-granary');
if(granaryMode)replacedInWalk.add(20);
const blockMorning=blockStudy&&opt.has('ward-morning');
const blockRebuild=['rebuild','anchored','cloth-court','linked-ward','town-walk'].includes(blockLook);
const serviceSetts=opt.get('batch')==='west-perimeter-setts';
const perimeterHouses=serviceSetts||opt.get('batch')==='west-perimeter-houses';
const moversPorches=perimeterHouses||opt.get('batch')==='west-movers-porches';
const exteriorAprons=moversPorches||opt.get('batch')==='west-exterior-aprons';
const exteriorSupports=exteriorAprons||opt.get('batch')==='west-exterior-supports';
const vergeTerraces=exteriorSupports||opt.get('batch')==='west-verge-terraces';
const yardFronts=vergeTerraces||opt.get('batch')==='west-yard-fronts';
const districtPlaster=yardFronts||opt.get('batch')==='west-district-plaster';
const plannedPockets=districtPlaster||opt.get('batch')==='west-court-trees';
const serviceRoutes=plannedPockets||opt.get('batch')==='west-service-links';
const recessedBays=serviceRoutes||opt.get('batch')==='west-recessed-bays';
const gateJambs=recessedBays||opt.get('batch')==='west-gate-jambs';
const plazaShelters=gateJambs||opt.get('batch')==='west-plaza-shelters';
const thresholds=plazaShelters||opt.get('batch')==='west-closed-thresholds';
const profile=thresholds||opt.get('batch')==='west-residential-roofs';
const courts=profile||opt.get('batch')==='west-inner-courts';
const fabric=courts||opt.get('batch')==='west-street-fabric';
const footways=fabric||opt.get('batch')==='west-public-footways';
const curtains=footways||opt.get('batch')==='west-curtain-walls';
const housing=curtains||opt.get('batch')==='west-housing-corners';
const parkLawns=housing||opt.get('batch')==='west-park-lawns';
const stableCourt=parkLawns||opt.get('batch')==='west-stable-court';
const streetReturns=stableCourt||opt.get('batch')==='west-street-returns';
const roofline=streetReturns||opt.get('batch')==='west-roofline';
const passages=roofline||opt.get('batch')==='west-cross-passages';
const walls=passages||opt.get('batch')==='west-street-walls';
const batch=walls?'west-gate-links':opt.get('batch');
const caseProof=['west-gates','west-frontages','west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch)?renovateApproaches({T,scene,base,floorY,civic:['west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch),outer:['west-landscape','west-gate-links'].includes(batch)||stableYard,remaining:batch==='west-gate-links'||stableYard,passages,stableCourt:stableCourt||stableYard,parkLawns,footways,serviceRoutes}):null;
let frontageProof=null, townLots=null;
if(['west-frontages','west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch)){
 const r=await fetch('../baseline/town-lots.json');
 if(!r.ok)throw Error('Missing tracked seed-31 lot build');
 townLots=await r.json();
 frontageProof=blockStudy&&blockLook!=='current'&&!joinedWalk?null:dressFrontages({scene,base,lots:townLots,excludeLots:joinedWalk?replacedInWalk:new Set()});
}
const plazaProof=['west-civic','west-envelopes','west-landscape','west-gate-links'].includes(batch)?furnishCivicCourt({scene}):null;
const envelopeProof=['west-envelopes','west-landscape','west-gate-links'].includes(batch)?finishTownEnvelopes({scene,base,sun,renderer,infiniteSky:joinedWalk&&opt.has('town-infinite-sky')}):null;
const landscapeProof=(['west-landscape','west-gate-links'].includes(batch)||['movers-yard','range-watercourt','stable-yard','town-walk'].includes(blockLook))?dressOuterVerges({scene,base,floorY,excludeGates:rangeVerge?new Set(['Range']):new Set(),moversCrowns:joinedWalk&&opt.has('range-movers-ground')}):null;
const westOutworks=joinedWalk&&opt.has("west-outworks-surface")?giveWestOutworksSurface({base}):null;
const quarryMargins=joinedWalk&&opt.has("west-quarry-regrowth")?growWestQuarryMargins({scene,base,floorY}):null;
const gateLinkProof=batch==='west-gate-links'?dressGateLinks({scene,floorY}):null;
const wallFinish=walls?finishStreetWalls({base}):null;
const rooflineProof=roofline?finishRoofline({base,lots:townLots}):null;
const streetReturnProof=streetReturns?dressStreetReturns({scene,base,lots:townLots}):null;
const stableCourtProof=(stableCourt||stableYard)?dressStableCourt({scene,base,lots:townLots,skipRear:stableYard}):null;
const parkGroveOn=joinedWalk&&opt.has('park-grove-farrier-roof');
const parkLawnsProof=(parkLawns||(blockLook==='linked-ward'&&opt.has('park-threshold'))||joinedWalk)?landscapeParkLawns({scene,floorY,renewBeds:parkGroveOn?parkGroveRenewalBeds:null}):null;
const housingProof=housing?refitHousingCorners({scene,base,lots:townLots}):null;
const curtainProof=(curtains||['linked-ward','movers-yard','range-watercourt','stable-yard','town-walk'].includes(blockLook))?finishCurtains({base}):null;
const courtProof=courts?dressInnerCourts({scene,base,floorY,lots:townLots}):null;
const profileProof=profile?articulateResidentialRoofs({scene,base,lots:townLots}):null;
const fabricProof=fabric?finishStreetFabric({base}):null;
const thresholdProof=thresholds?fitTownThresholds({scene,base,lots:townLots,floorY,excludeLots:granaryMode?new Set([20]):undefined}):null;
const sheltersProof=(plazaShelters||joinedWalk)?dressPlazaEdges({scene,floorY,formedEast:opt.has('civic-open-market')}):null;
const jambsProof=(gateJambs||joinedWalk)?dressGateJambs({scene,base,floorY,excludeGates:joinedWalk?new Set([...(westArrival?['Park','West']:['Park']),...(opt.has('range-gate-throat')?['Range']:[]),...(opt.has('east-gate-masonry')?['East']:[]),...(opt.has('movers-full-piers')?['Movers']:[])]):new Set()}):null;
const moversPiers=joinedWalk&&opt.has('movers-full-piers')?reauthorMoversPiers({scene,base,floorY}):null;
const eastProof=eastOutside?await stageEastOutside({scene,floorY,transition:opt.has('east-transition')}):null;
if(eastProof&&opt.has("east-ironwood-folds"))eastProof.receipt.ironwoodFolds=buildEastIronwoodFolds({scene,groundEdge:eastProof.groundEdge});
const recessProof=recessedBays?buildRecessedBays({scene,base,lots:townLots,floorY}):null;
const pocketProof=(plannedPockets||courtLinkMode)?seedCourtTrees({scene,lots:townLots,floorY,advancedCrowns:opt.has('court-crown-forms'),includePockets:plannedPockets?null:new Set(['north lime tree','stable service pear'])}):null;
const plasterProof=districtPlaster?weatherDistrictPlaster({scene,base,lots:townLots}):null;
const yardFrontsProof=yardFronts?refurbishYardFronts({scene,base,lots:townLots,floorY}):null;
const vergeTerraceProof=vergeTerraces?plantVergeTerraces({scene,floorY,outerTrees:landscapeProof?.trees??[]}):null;
const supportsProof=exteriorSupports?carveWallSupports({scene,base,floorY}):null;
const apronsProof=exteriorAprons?weatherExteriorAprons({base}):null;
const moversPorchesProof=moversPorches?fitMoversPorches({scene,base,floorY}):null;
const perimeterHouseProof=perimeterHouses?refitPerimeterHouses({base,lots:townLots}):null;
const serviceSettProof=serviceSetts?relayServiceSetts({base,floorY}):null;
const parkGateProof=['park-loggias','linked-ward','town-walk'].includes(blockLook)?rebuildParkGate({scene,base,lots:townLots,floorY,fittedRoofs:joinedWalk&&opt.has('south-ward-fitted-roofs'),wardCrossRoofs:joinedWalk&&opt.has('ward-cross-roofs'),tradeBase:joinedWalk&&opt.has('park-trade-base'),parkLaneHouses:joinedWalk&&opt.has('park-lane-houses'),civicTrading:joinedWalk&&opt.has('civic-trade-elevations'),exchangeGallery:joinedWalk&&opt.has('south-exchange-gallery'),exchangeGalleryBacking:joinedWalk&&opt.has('south-exchange-footways'),tradeEaveBearings:joinedWalk&&opt.has('trade-eave-bearings'),southCourtWorkshops:joinedWalk&&opt.has('south-court-trade-faces'),dyeCourtStair:joinedWalk&&opt.has('dye-court-stair'),exchangeWorkfloor:joinedWalk&&opt.has('exchange-workfloor-verges'),stableParkWorkfloors:joinedWalk&&opt.has('stable-park-workfloors'),wardCivicMasses:joinedWalk&&opt.has('ward-civic-masses'),parkHallVaults:joinedWalk&&opt.has('park-hall-vaults'),exchangeEastWorkwall:joinedWalk&&opt.has('exchange-east-workwall'),merchantWorkrooms:joinedWalk&&opt.has('merchant-workrooms'),rangeParkWorkends:joinedWalk&&opt.has('range-park-workends'),parkTradeRooms:joinedWalk&&opt.has('park-trade-rooms'),parkPotteryFronts:joinedWalk&&opt.has('park-pottery-fronts'),exchangeRecords:joinedWalk&&opt.has('exchange-records-water-apron'),stableDyerWorkwalls:joinedWalk&&opt.has('stable-dyer-workwalls')}):null;
const blockStudyProof=blockRebuild?rebuildSouthWard({scene,base,lots:townLots,floorY,clothCourt:['cloth-court','linked-ward','town-walk'].includes(blockLook),parkLaneHouses:joinedWalk&&opt.has('park-lane-houses'),parkSoffit:joinedWalk&&opt.has('stable-corner-saddles'),parkCornerAttic:joinedWalk&&opt.has('park-corner-attic'),clothLoadingBay:joinedWalk&&opt.has('cloth-court-loading-bay'),seatedVatsLoft:joinedWalk&&opt.has('seated-vats-work-loft'),parkDyersSide:joinedWalk&&opt.has('park-dyers-side'),parkLaneMassing:joinedWalk&&opt.has('park-lane-massing'),southAlleyBays:joinedWalk&&opt.has('south-alley-workbays'),parkWorkshopReturns:joinedWalk&&opt.has('park-workshop-returns'),parkWorkroomCorners:joinedWalk&&opt.has('park-workroom-corners'),parkWorkingCanopies:joinedWalk&&opt.has('park-working-canopies'),loadingSaddles:joinedWalk&&opt.has('loading-saddles'),parkNorthWorkrooms:joinedWalk&&opt.has('park-north-workrooms'),parkDrying:joinedWalk&&opt.has('park-drying-oriel'),twoServiceFaces:joinedWalk&&opt.has('two-service-faces'),hayLoft:joinedWalk&&opt.has('stable-hay-loft'),twoTradeRearWalls:joinedWalk&&opt.has('two-trade-rear-walls'),streetWorkingFronts:joinedWalk&&opt.has('street-working-fronts'),parkDryingArcades:joinedWalk&&opt.has('park-drying-arcades'),parkTradeRooms:joinedWalk&&opt.has('park-trade-rooms'),serviceDyeCorners:joinedWalk&&opt.has('service-dye-corners')}):null;
const anchorProof=['anchored','cloth-court','linked-ward','town-walk'].includes(blockLook)?anchorWardLandmarks({scene,base,lots:townLots,floorY}):null;
const parkCrown=(blockLook==='linked-ward'&&opt.has('park-threshold')||joinedWalk)?crownParkThreshold({scene,base,floorY}):null;
const moversYard=(blockLook==='movers-yard'||joinedWalk)?rebuildMoversYard({scene,base,lots:townLots,floorY,supplyReturns:joinedWalk&&opt.has('movers-supply-returns'),fittedSupplyRoofs:joinedWalk&&opt.has('movers-return-setts'),frontagePlinths:joinedWalk&&opt.has('trade-plinths') ,tradeLofts:joinedWalk&&opt.has('north-trade-lofts'),sailWing:joinedWalk&&opt.has('sailhouse-attic'),sealTrade:joinedWalk&&opt.has('sealed-trade-joins'),deliveryAlleyWalls:joinedWalk&&opt.has('delivery-alley-walls'),ropeLoftSouthWorks:joinedWalk&&opt.has('rope-loft-south-works'),loadingSaddles:joinedWalk&&opt.has('loading-saddles'),workshopJambs:joinedWalk&&opt.has('north-service-bearings'),ropeWheelwrightBeds:joinedWalk&&opt.has('rope-wheelwright-beds'),joinedExteriors:joinedWalk&&opt.has('movers-joined-exteriors'),reservoirAndSailworks:joinedWalk&&opt.has('reservoir-and-sailworks'),workyard:joinedWalk&&opt.has('northwest-workyard'),sailmakerFront:joinedWalk&&opt.has('sailmaker-working-front'),merchantWorkrooms:joinedWalk&&opt.has('merchant-workrooms'),sailLoftProjection:joinedWalk&&opt.has('sail-loft-projections'),wheelwrightWorks:joinedWalk&&opt.has('wheelwright-works')}):null;
const watercourt=(blockLook==='range-watercourt'||joinedWalk)?rebuildRangeWatercourt({scene,base,lots:townLots,floorY,fittedRoofs:joinedWalk&&opt.has('south-ward-fitted-roofs'),wardCrossRoofs:joinedWalk&&opt.has('ward-cross-roofs'),fittedEastRoofs:eastRoofJoins,tradeBase:joinedWalk&&opt.has('range-trade-base'),pumpNorth:joinedWalk&&opt.has('pump-north-front'),hallNorth:joinedWalk&&opt.has('range-hall-return'),pumpEast:joinedWalk&&opt.has('south-trade-masses'),waterCourtFacades:joinedWalk&&opt.has('range-drinking-courts'),tradeEaveBearings:joinedWalk&&opt.has('trade-eave-bearings'),rangeGardenLoft:joinedWalk&&opt.has('range-garden-loft'),outerWorkBays:joinedWalk&&opt.has('outer-work-bays'),rebuildLaneBases:joinedWalk&&opt.has('civic-lane-bases'),watchChambers:joinedWalk&&opt.has('civic-watch-chambers'),hallWestWorks:joinedWalk&&opt.has('yard-hall-masses'),rangeRoofSeats:joinedWalk&&opt.has('range-roof-seats'),reservoirAndSailworks:joinedWalk&&opt.has('reservoir-and-sailworks'),fountainQuarter:joinedWalk&&opt.has('range-fountain-quarter'),waterworkHoods:joinedWalk&&opt.has('range-waterwork-hoods'),rangeWorkfronts:joinedWalk&&opt.has('range-workfronts'),openWorkwalls:joinedWalk&&opt.has('two-open-workwalls'),pumpNorthGallery:joinedWalk&&opt.has('range-landing-structures'),pumpWestWorks:joinedWalk&&opt.has('cross-lane-pump-works')}):null;
const rebuiltStable=stableYard?renovateStableYard({scene,base,lots:townLots,floorY,replaceRearSetts:courtLinkMode,fittedEastRoofs:eastRoofJoins,coachLoft:joinedWalk&&opt.has('stable-coach-loft'),tradeBase:joinedWalk&&opt.has('stable-trade-base'),frontagePlinths:joinedWalk&&opt.has('trade-plinths'),twoServiceFaces:joinedWalk&&opt.has('two-service-faces'),hayLoft:joinedWalk&&opt.has('stable-hay-loft'),coachCheeks:joinedWalk&&opt.has('yard-hall-masses'),arrivalWorkshopMasses:joinedWalk&&opt.has('arrival-workshop-masses'),stableParkWorkfloors:joinedWalk&&opt.has('stable-park-workfloors'),farrierAndZip:joinedWalk&&opt.has('farrier-and-zip'),westVentilation:joinedWalk&&opt.has('stable-west-ventilation'),zipServiceReturns:joinedWalk&&opt.has('zip-service-returns'),roofHallsEnabled:joinedWalk&&opt.has('stable-roof-halls'),bearingWalls:joinedWalk&&opt.has('stable-bearing-walls'),twoTradeRearWalls:joinedWalk&&opt.has('two-trade-rear-walls'),serviceFrontageJoins:joinedWalk&&opt.has('service-frontage-joins'),hayReceiving:joinedWalk&&opt.has('stable-hay-receiving'),coachAxleStores:joinedWalk&&opt.has('back-lane-works')}):null;
const stableEastPassage=rebuiltStable&&opt.has('stable-east-passage')?buildStableEastPassage({scene,base,stableDyerWorkwalls:joinedWalk&&opt.has("stable-dyer-workwalls")}):null;
const mainStreet=mainRenovation?renovateMainStreet({scene,base,openGuildTrades:opt.has('main-street-open-trades'),clothTallyRooms:opt.has("cloth-tally-rooms"),mercerZipWorkwalls:opt.has('mercer-zip-workwalls'),lots:townLots,floorY,leaseSides:opt.has('lease-side-walls'),joineryYard:opt.has('joinery-yard-elevation'),weighHouseRear:opt.has('weigh-house-rear'),civicRoofSeats:opt.has('main-street-roof-seats'),marketUpperFronts:joinedWalk&&opt.has('market-upper-fronts'),leaseWest:opt.has('lease-west-elevations'),workshopPockets:opt.has('market-workshop-pockets'),cornerCuts:joinedWalk&&opt.has('main-street-corner-cuts'),workingCornerBays:joinedWalk&&opt.has('working-corner-bays'),rookBay:joinedWalk&&opt.has('rook-and-linen-workrooms'),streetWorkingFronts:joinedWalk&&opt.has('street-working-fronts'),mercersRainfronts:joinedWalk&&opt.has('mercers-rainfronts'),marketLoadingFronts:joinedWalk&&opt.has('market-loading-fronts')}):null;
const civicGatehouses=civicEast?renovateCivicGatehouses({scene,base,lots:townLots,floorY,crownFinish:opt.has('civic-crowns'),outerWorkBays:joinedWalk&&opt.has('outer-work-bays'),rebuildLaneBases:joinedWalk&&opt.has('civic-lane-bases'),watchChambers:joinedWalk&&opt.has('civic-watch-chambers'),laneLoggiasEnabled:joinedWalk&&opt.has('civic-lane-loggias'),arrisEnabled:joinedWalk&&opt.has('civic-arris'),projectedGalleries:joinedWalk&&opt.has('civic-projected-galleries'),cornerWatches:joinedWalk&&opt.has('civic-corner-watches')}):null;
const westArrivalProof=westArrival?renovateWestArrival({scene,base,zipSmithCorners:joinedWalk&&opt.has("zip-smith-corners"),mercerZipWorkwalls:opt.has('mercer-zip-workwalls'),floorY,gallery:opt.has('west-gate-gallery'),westGateArcade:joinedWalk&&opt.has('west-gate-arcade'),arrivalWorkshopMasses:joinedWalk&&opt.has('arrival-workshop-masses'),farrierAndZip:joinedWalk&&opt.has('farrier-and-zip'),westVentilation:joinedWalk&&opt.has('stable-west-ventilation'),zipServiceReturns:joinedWalk&&opt.has('zip-service-returns'),workingCornerBays:joinedWalk&&opt.has('working-corner-bays'),zipRoofWorks:joinedWalk&&opt.has('zip-roof-works'),serviceFrontageJoins:joinedWalk&&opt.has('service-frontage-joins')}):null;
const northwestProof=northwestLanes?rebuildNorthwestLanes({scene,lots:townLots,base,floorY,flintStair:opt.has('northwest-flint-stair'),workyard:opt.has('northwest-workyard'),receivingHood:opt.has('north-receiving-hood'),laneWorkwalls:opt.has('lane-workwalls'),projectingRooms:opt.has('northwest-projecting-rooms')}):null;
const civicSquare=joinedWalk&&opt.has('civic-square')?fitCivicSquare({scene,base,floorY,newLayout:opt.has('civic-paving-layout')}):null;
const marketRoofs=joinedWalk&&opt.has('market-roofs')?rebuildMarketRoofs({scene,base,lots:townLots,floorY}):null;
const marketLaneReturns=marketRoofs&&opt.has('market-lane-returns')?renovateMarketLaneReturns({scene,base,lots:townLots,floorY,cornerCuts:joinedWalk&&opt.has('main-street-corner-cuts'),rookBay:joinedWalk&&opt.has('rook-and-linen-workrooms')}):null;
const marketLaneFloor=marketRoofs&&opt.has('market-lane-floor')?paveMarketWorkLanes({scene,floorY}):null;
const northReturnShoulders=joinedWalk&&opt.has('north-return-shoulders')?paveNorthReturnShoulders({scene,floorY}):null;
const leaseWorkCourts=mainStreet&&opt.has('lease-work-courts')?groundLeaseWorkCourts({scene,floorY}):null;
const rangeVergeProof=rangeVerge?rebuildRangeVerge({scene,base,floorY}):null;
const courtLinks=courtLinkMode?fitCourtLinks({scene,base,lots:townLots,floorY,receivingStreets:opt.has('working-street-joins'),terminalBearing:opt.has('stable-terminal-bearing')}):null;
const moversTrade=joinedWalk&&opt.has('movers-trade')?rebuildMoversTrade({scene,base,floorY,earthworks:opt.has('movers-yard-earthworks'),refitDispatch:opt.has('movers-dispatch-approach')}):null;
const curtainHouses=joinedWalk&&opt.has('curtain-houses')?rebuildCurtainHouses({scene,base,clothTallyRooms:opt.has("cloth-tally-rooms"),lots:townLots,floorY,cooperGallery:opt.has('cooper-drying-gallery'),tradeArcades:opt.has('curtain-trade-arcades'),serviceEnds:opt.has('curtain-service-ends'),laneWorkwalls:opt.has('lane-workwalls')}):null;
const wallDrains=joinedWalk&&opt.has('wall-drains')?fitWallDrains({scene,base,floorY}):null;
const northwestCurtainApron=joinedWalk&&opt.has('northwest-curtain-apron')?buildNorthwestCurtainApron({scene,base,floorY}):null;
const curtainBatteredToes=joinedWalk&&opt.has("curtain-battered-toes")?buildCurtainBatteredToes({scene,base,floorY}):null;
const wallWalk=joinedWalk&&opt.has('wall-walk')?joinExteriorWallWalks({scene,base,floorY}):null;
const northServiceHouses=joinedWalk&&opt.has('north-service-houses')?rebuildNorthServiceHouses({scene,base,lots:townLots,floorY,northYardWorkLights:opt.has('north-yard-lights'),workingCornerVaults:opt.has('working-corner-vaults')}):null;
const northYardFloor=joinedWalk&&opt.has('north-yard-floor')?fitNorthYardFloor({scene,floorY,joinedMouths:opt.has('working-street-joins')}):null;
const marketHouseReturns=joinedWalk&&opt.has('market-house-returns')?rebuildMarketHouseReturns({scene,base,lots:townLots,floorY,eastGrounding:opt.has('inner-fronts'),eastWeaversJetty:opt.has('east-weavers-jetty'),northServiceGallery:opt.has('north-service-gallery'),marketWeaversCorner:opt.has('market-weavers-corner'),marketRoofHalls:opt.has('market-roof-halls'),openWorkwalls:opt.has('two-open-workwalls')}):null;
const rangeGateThroat=joinedWalk&&opt.has('range-gate-throat')?fitRangeGateThroat({scene,base,floorY,tallyGallery:opt.has('range-court-stonework')}):null;
const marketAprons=joinedWalk&&opt.has('market-aprons')?fitMarketAprons({scene,floorY}):null;
const southWardHouses=joinedWalk&&opt.has('south-ward-houses')?rebuildSouthWardHouse({scene,base,lots:townLots,floorY,linenLoft:opt.has('rook-and-linen-workrooms')}):null;
const southWardLane=joinedWalk&&opt.has('south-ward-lane')?fitSouthWardLane({scene,floorY}):null;
const parkSideCourt=joinedWalk&&opt.has('park-side-court')?fitParkSideCourt({scene,floorY}):null;
const rangeYardHouse=joinedWalk&&opt.has('range-yard-house')?rebuildRangeYardHouse({scene,base,lots:townLots,floorY,rangeParkWorkends:opt.has('range-park-workends'),workyardRoof:opt.has('gate-workyard-roofs')}):null;
const serviceBoardBacks=joinedWalk&&opt.has('service-board-backs')?fitServiceBoardBacks({scene,base,floorY,shelters:opt.has('civic-board-shelters')}):null;
const wardCourts=joinedWalk&&opt.has('ward-courts')?finishWardCourts({scene,floorY}):null;
const moversReturnSetts=joinedWalk&&opt.has('movers-return-setts')?layMoversReturns({scene,floorY,meetMouths:opt.has('movers-mouths')}):null;
const eastGateMasonry=joinedWalk&&opt.has('east-gate-masonry')?fitEastGateMasonry({scene,base,floorY}):null;
const eastThresholdSetts=joinedWalk&&opt.has('east-threshold-setts')?paveEastThreshold({scene,floorY}):null;
const eastGateVerges=joinedWalk&&eastProof&&opt.has('east-gate-verges')?groundEastGateVerge({scene,floorY,floorEast:eastProof.floorEast}):null;
const eastRoadSeam=joinedWalk&&eastProof&&opt.has('east-road-seam')?fitEastRoadSeam({scene,floorY,floorEast:eastProof.floorEast}):null;
const parkGateVault=parkCrown&&opt.has('park-gate-vault')?fitParkVault({scene,base,floorY}):null;
const stableGateCanopy=joinedWalk&&opt.has('stable-gate-canopy')?fitStableCanopy({scene,base,floorY}):null;
const rangeFootways=joinedWalk&&opt.has('range-footways')?fitRangeFootways({scene,floorY}):null;
const moversRoadmouth=joinedWalk&&opt.has('movers-roadmouth')?joinMoversRoadmouth({scene,floorY}):null;
const tinkerEastReturn=marketRoofs&&opt.has('tinker-east-return')?renovateTinkerEast({scene,base,lots:townLots,floorY}):null;
const armsEastReturn=marketRoofs&&opt.has('arms-east-return')?renovateArmsEast({scene,base,lots:townLots,floorY}):null;
const marketWorkingLofts=armsEastReturn&&tinkerEastReturn&&!opt.has("market-east-workrooms")&&opt.has("market-working-lofts")?fitMarketWorkingLofts({scene,lots:townLots,floorY}):null;
const pumpNorthFootway=joinedWalk&&opt.has('pump-north-front')?joinPumpHouseNorthStreet({scene,floorY}):null;
const innerFronts=joinedWalk&&opt.has('inner-fronts')?groundInnerFronts({scene,floorY}):null;
const serviceSills=joinedWalk&&opt.has('service-sills')?groundServiceSills({scene,floorY}):null;
const serviceBoardFronts=joinedWalk&&opt.has('service-board-fronts')?dressServiceBoardFaces({scene,base,floorY}):null;
const civicLanterns=joinedWalk&&opt.has('civic-lanterns')?remakeCivicLanterns({scene,base,floorY}):null;
const marketCrossCourts=joinedWalk&&opt.has('market-cross-courts')?fitMarketCrossCourts({scene,floorY}):null;
const streetWallFootings=joinedWalk&&opt.has('street-wall-footings')?fitWallFootings({scene,floorY}):null;
const rangeWayfinding=joinedWalk&&opt.has('range-wayfinding')?restoreRangeWayfinding({scene,base,floorY}):null;
const rangeShrubForms=joinedWalk&&opt.has('range-shrub-forms')?restoreRangeShrubs({scene,base,floorY}):null;
const rangeShadeGrove=joinedWalk&&opt.has('range-shade-grove')?rebuildRangeShadeGrove({scene,base,floorY}):null;
const rangeGardenFloor=joinedWalk&&opt.has('range-garden-floor')?finishRangeGardenFloor({base}):null;
const rangeBerm=joinedWalk&&opt.has('range-berm')?fitRangeBerm({scene,base,floorY,chalkCoppice:opt.has('range-chalk-coppice')}):null;
const parkMeadowVerges=joinedWalk&&opt.has('park-meadow-verges')?growParkVerge({scene,base,floorY}):null;
const rangeBermFootway=joinedWalk&&opt.has('range-berm-footway')?finishRangeBermFootway({scene,base,floorY}):null;
const eastShoulders=joinedWalk&&opt.has('east-shoulders')?fitEastShoulders({scene,floorY}):null;
const southCrossProof=southCross?rebuildSouthCrossReturns({scene,base,lots:townLots,floorY,sawyerNorth:opt.has('south-trade-masses'),sealTrade:joinedWalk&&opt.has('sealed-trade-joins'),tradeEaveBearings:opt.has('trade-eave-bearings'),southCourtWorkshops:joinedWalk&&opt.has('south-court-trade-faces'),kilnEastButtresses:joinedWalk&&opt.has('kiln-east-buttresses'),kilnSouthLoading:joinedWalk&&opt.has('kiln-south-loading-screen'),southCrossWorkingReturns:joinedWalk&&opt.has('south-cross-working-returns'),kilnNorthBase:joinedWalk&&opt.has('kiln-north-workbase'),craftFronts:joinedWalk&&opt.has('south-cross-craft-fronts')}):null;
const wardLighting=blockMorning?tuneWardLight({T,scene,sun,renderer}):null;
const townContact=joinedWalk&&opt.has('contact-light')?makeTownContactLight({T,scene,camera,sun,renderer}):null;
const renderReview=()=>townContact?townContact.render():renderer.render(scene,camera);
if(watercourt&&opt.has('animate-watercourt')){const ripple=(t)=>{watercourt.waterClock.value=t*.001;renderReview();requestAnimationFrame(ripple);};requestAnimationFrame(ripple);}
const cornerWorkEdges=joinedWalk&&opt.has('corner-work-edges')?fitCornerWorkEdges({scene,lots:townLots,floorY}):null;
const mercersCutthrough=joinedWalk&&opt.has('mercers-cutthrough')?fitMercersCutthrough({scene,floorY}):null;
const joinedProof=joinedSurvey?checkTownWalk(floorY):null;
const northLaneCorner=joinedWalk&&opt.has('north-lane-corner')?rebuildNorthLaneCorner({scene,base,lots:townLots,floorY,workshopJambs:opt.has('north-service-bearings'),replaceSouth:granaryMode}):null;
const southExchangeFootways=joinedWalk&&opt.has('south-exchange-footways')?finishSouthExchangeFootways({scene,floorY}):null;
const exchangeSouthStreetJoin=joinedWalk&&opt.has('exchange-south-street-join')?joinExchangeSouthStreet({scene,floorY}):null;
const townStreetLinks=joinedWalk&&opt.has('town-street-links')?groundTownStreetLinks({scene,floorY}):null;
const westCarriageway=joinedWalk&&opt.has('west-gate-carriageway')?finishWestGateCarriageway({scene,floorY}):null;
const stableCornerSaddles=joinedWalk&&opt.has('stable-corner-saddles')?groundStableCornerSaddles({scene,floorY}):null;
const rangeCartSaddle=joinedWalk&&opt.has("range-cart-saddle")?fitRangeCartSaddle({scene,floorY}):null;
const northDrainCourt=joinedWalk&&opt.has("north-drain-court")?joinNorthDrainCourt({scene,base,floorY,wardCivicMasses:opt.has('ward-civic-masses')}):null;
const armoryLoadingCourt=joinedWalk&&opt.has("armory-loading-court")?replaceArmoryLoadingCourt({scene,base,floorY,zipSmithCorners:opt.has("zip-smith-corners"),sealTrade:opt.has('sealed-trade-joins'),marketLoadingFronts:opt.has('market-loading-fronts')}):null;
const sailhouseSills=joinedWalk&&opt.has('sailhouse-attic')?laySailhouseSills({scene,floorY}):null;
const rangeGateShoulderJoins=joinedWalk&&opt.has("range-gate-shoulder-joins")?joinRangeGateShoulders({scene,floorY}):null;
const parkLoggiaApron=joinedWalk&&opt.has("park-loggia-apron")?seatParkLoggiaApron({scene,floorY}):null;
const armoryCourtLinks=joinedWalk&&opt.has("armory-court-links")?groundArmoryCourtLinks({scene,floorY}):null;
const westScrambleStrata=joinedWalk&&opt.has("west-scramble-strata")?sculptWestScrambleStrata({scene,base}):null;
const civicObeliskWorks=joinedWalk&&opt.has("civic-obelisk-works")?sculptCivicObelisk({scene,base}):null;
const joineryWorkApron=joinedWalk&&opt.has('joinery-work-apron')?fitJoineryWorkApron({scene,floorY}):null;
const westRidgeHorizon=joinedWalk&&opt.has("west-ridge-horizon")?buildWestRidgeHorizon({scene,nativeBounds:b0}):null;
const westRoadShoulders=joinedWalk&&opt.has("west-road-shoulders")?buildWestRoadShoulders({scene,base,floorY}):null;
const rangeMoversGround=joinedWalk&&opt.has('range-movers-ground')?finishRangeMoversGround(base):null;
const streetJunctionGround=joinedWalk&&opt.has("street-junction-ground")?finishStreetJunctionGround(base):null;
const bearings=joinedWalk&&opt.has('north-service-bearings')?{lane:northLaneCorner?.stock??null,roof:moversYard?.ropeRoof??null,streetBed:bedNorthDeliveryLane(base)}:null;
const southCrossYardPaving=joinedWalk&&opt.has("south-cross-working-returns")?fitSouthCrossYardPaving(base):null;
const ropeWheelwrightBeds=joinedWalk&&opt.has('rope-wheelwright-beds')?joinRopeWheelwrightBeds({base,floorY}):null;
const southCrossWashCourt=joinedWalk&&opt.has("south-cross-wash-court")?fitSouthCrossWashCourt({scene,base,floorY}):null;
const southernGateFabric=joinedWalk&&opt.has("southern-gate-fabric")?fitSouthernGateFabric({scene,base,floorY}):null;
const stablePaddock=joinedWalk&&opt.has("stable-paddock-approach")?renewStablePaddock({scene,base,floorY}):null;
const moversDeliveryRunoff=joinedWalk&&opt.has("movers-delivery-runoff")?seatMoversDeliveryRunoff({scene,floorY}):null;
const weighHouseLane=joinedWalk&&opt.has("weigh-house-rear")?seatWeighHouseLane({scene,floorY}):null;
const marketServiceElevations=marketRoofs&&opt.has("market-service-elevations")?rebuildMarketServiceElevations({scene,base,lots:townLots,floorY,arcadeHall:opt.has('market-coach-interfaces')}):null;
const rookUpperStreet=marketRoofs&&opt.has('market-upper-fronts')?renovateRookUpperStreet({scene,base,lots:townLots}):null;
const guildRoofHall=marketServiceElevations&&opt.has('market-roof-halls')?fitGuildRoofHall({scene,base,lot:townLots[23]}):null;
const marketEastWorkrooms=tinkerEastReturn&&armsEastReturn&&opt.has('market-east-workrooms')?fitMarketEastWorkrooms({scene,lots:townLots}):null;
const marketCornerBearings=rookUpperStreet&&opt.has('market-corner-bearings')?buildMarketCornerBearings({scene,lots:townLots,floorY}):null;
const northAlleyEastBearings=joinedWalk&&opt.has('north-alley-east-bearings')?finishEastAlleyBearings({scene,base,floorY}):null;
const northAlleyCistern=joinedWalk&&opt.has('north-alley-cistern')?finishNorthAlleyCistern({scene,base,floorY}):null;
const northAlleyJoiners=joinedWalk&&opt.has('north-alley-joiners')?rebuildNorthAlleyJoiners({scene,base,lots:townLots,floorY}):null;
const crossLanePumpWorks=joinedWalk&&opt.has('cross-lane-pump-works')?fitCrossLanePumpWorks({scene,floorY}):null;
const townSurfaceFabric=joinedWalk&&opt.has("town-surface-fabric")?fitTownSurfaceFabric(scene):null;
const workingStreetJoins=joinedWalk&&opt.has('working-street-joins')?fitThresholdSeams({scene,floorY},workingStreetThresholds):null;
const parkCurtainLandings=joinedWalk&&opt.has("park-curtain-landings")?joinParkCurtainLandings({scene,floorY}):null;
const moversExteriorFootings=joinedWalk&&opt.has('movers-joined-exteriors')?joinMoversExteriorFootings({scene,floorY}):null;
const tradeWeatherShelters=joinedWalk&&opt.has("trade-weather-shelters")?fitTradeWeatherShelters({scene,lots:townLots,floorY}):null;
const skyLitGlazing=joinedWalk&&opt.has("sky-lit-glazing")?fitSkyLitGlazing(scene):null;
const continuousFooting=joinedWalk&&opt.has("continuous-footing")?fitContinuousFooting({scene,floorY}):null;
const coachCourt=joinedWalk&&opt.has('market-coach-interfaces')?fitThresholdSeams({scene,floorY},coachCourtCourses):null;
const plantedApproaches=joinedWalk&&opt.has('planted-approach-edges')?shapePlantedApproaches({scene,floorY}):null;
const footprints=[],viewSeats=new Map();
for(const stop of townWalkStops)if(joinedSurvey){
 const y=floorY(stop.eye[0],stop.eye[2]);
 if(y===null)throw Error('Town walk station has no original floor: '+stop.key);
 viewSeats.set(stop.key,[stop.eye[0],y+1.7,stop.eye[2]]);
 footprints.push({name:stop.key,eye:[stop.eye[0],y+1.7,stop.eye[2]],target:stop.aim,ground:y,stage:'staged; original floor support'});
}
for(const [name,p] of Object.entries(poses)){
 const [x,y,z]=p.eye;
 if(p.surface==='east'){
  const ground=eastProof?.floorEast(x,z)??null;
  if(ground!==null)viewSeats.set(name,[x,ground+1.7,z]);
  footprints.push({name,eye:ground===null?p.eye:[x,ground+1.7,z],target:p.aim,ground,stage:'staged East art only'});
 }else if(p.surface==='roof'){
  ray.set(top.set(x,y-.04,z),down);ray.far=3.4;
  const roof=ray.intersectObjects(floor,false).find(h=>{
   if(p.roofLot){
    if(!/w0b roof2/i.test(h.object.material?.name??''))return false;
    for(let o=h.object;o&&o!==base;o=o.parent){const m=o.name.match(/LOT[^0-9]*([0-9]+)/i);if(m&&Number(m[1])===p.roofLot)return true;}
    return false;
   }
   return /Zip.?House.*(rooftop.?plane|flat.?cyan.?shell)|Landing.?pad|roof.?deck/i.test(h.object.name);
  });
  if(!roof)throw Error('No supported rooftop deck at the sampled eye point');
  const seat=[x,roof.point.y+1.7,z];viewSeats.set(name,seat);
  footprints.push({name,eye:seat,target:p.aim,ground:roof.point.y,support:roof.object.name,stage:p.roofLot?'staged W9b gatehouse roof':'landed roof look'});
 }else if(p.surface==='air'){
  footprints.push({name,eye:p.eye,target:p.aim,ground:null,stage:'staged cable arrival'});
 }else if(p.targetLot){
  const ground=floorY(x,z);
  if(ground===null)throw Error('No original exterior ground for '+name);
  const seat=[x,ground+1.7,z],from=new T.Vector3(...seat);
  const look=new T.Vector3(...p.aim).sub(from);
  ray.set(from,look.clone().normalize());ray.far=look.length()+.2;
  const hit=ray.intersectObjects(floor,false)[0];
  let tag=null;
  for(let o=hit?.object;o&&o!==base;o=o.parent){const m=o.name.match(/LOT[^0-9]*([0-9]+)/i);if(m){tag=Number(m[1]);break;}}
  viewSeats.set(name,seat);
  footprints.push({name,eye:seat,target:p.aim,ground,stage:'outer sightline; upper partial only',requestedLot:p.targetLot,visibleLot:tag,hit:hit?.object?.name??null,hitHeight:hit?.point?.y??null});
 }else footprints.push({name,eye:p.eye,target:p.aim,ground:floorY(x,z)});
}
const lotAudit=opt.has('lot-audit'), cornerAudit=opt.has('corner-audit'), survey=opt.has('lot-survey');
const sweptFaces=townLots&&(lotAudit||survey)?lotSweep({lots:townLots,base,floorY}):null;
const sweptCorners=townLots&&(cornerAudit||survey)?lotSweep({lots:townLots,base,floorY,corners:true}):null;
const allAudit={...sweptFaces?.all,...sweptCorners?.all};
const streetTargets=opt.get('street-sightlines')==='ungraded'?
 await fetch('./ungraded-faces.json').then(r=>{if(!r.ok)throw Error('Missing ungraded face manifest');return r.json();}):null;
const wide=townLots&&opt.has('street-sightlines')?streetSightlines({lots:townLots,base,floorY,targets:streetTargets}):null;
const corners=townLots&&opt.has('corner-sightlines')?cornerSightlines({lots:townLots,base,floorY}):null;
Object.assign(allAudit,wide?.shots,corners?.shots);
window.cornerSightlines=()=>corners?.summary??[];
const narrow=townLots&&opt.has('narrow-sightlines')?traceNarrowAlleyFaces({lots:townLots,base,floorY}):[];
for(const q of narrow)if(q.pose)allAudit[q.key]=q.pose;
window.narrowSightlines=()=>narrow;
const exteriorSkyline=townLots&&opt.has('outer-skyline')?exteriorSkylineAudit({base,lots:townLots,floorY}):[];
for(const v of exteriorSkyline)if(v.pose)allAudit[v.key]=v.pose;
window.exteriorSkyline=()=>exteriorSkyline;
const weakLaneViews=townLots&&opt.has('weak-lanes')?scoutWeakLaneViews({base,lots:townLots,floorY}):[];
for(const q of weakLaneViews)if(q.pose)allAudit[q.key]=q.pose;
window.weakLaneViews=()=>weakLaneViews;
window.streetSightlines=()=>wide?.summary??[];
const choices=[...(sweptFaces?.choices??[]),...(sweptCorners?.choices??[])];
const front={1:'south',2:'north',3:'south',4:'north',5:'north',6:'south-east',7:'west',8:'south-west',9:'north-west'};
function representative(){
 if(!survey)return [];
 return townLots.map((_,i)=>{
  const id=i+1;
  const available=choices.filter(c=>c.lot===id&&c.chosen);
  const grade=c=>{
   const [x,,z]=c.pose.eye;
   const inside=x>=-127.9&&x<=-8.1&&z>=-59.9&&z<=59.9;
   return (c.face===front[id]?30:0)+(inside?6:0)+(c.face.includes('-')?3:0)+c.pose.reach-1.2*Math.abs(c.pose.offset);
  };
  available.sort((a,b)=>grade(b)-grade(a)||a.key.localeCompare(b.key));
  return {lot:id,choice:available[0]??null};
 });
}
const civicCourtBounce=joinedWalk&&opt.has('civic-court-bounce')?fitCivicCourtBounce({T,scene}):null;
const mainPaving=mainStreet&&opt.has('main-street-worn-paving')?fitMainStreetPaving({T,scene,floorY}):null;
const stableCartway=joinedWalk&&opt.has('stable-cartway-skin')?paintStableCartway({base,floorY}):null;
const northwestCourt=joinedWalk&&opt.has("northwest-court-floor")?paintNorthwestCourt({base,floorY}):null;
const crossLaneSaddle=joinedWalk&&opt.has("cross-lane-saddle")?fitCrossLaneSaddle({base,scene,floorY,apron:!!marketAprons}):null;
const marketStreetSaddles=joinedWalk&&opt.has('market-street-saddles')?layMarketStreetSaddles({scene,base,floorY}):null;
const clothCourtGround=joinedWalk&&opt.has('cloth-court-ground-join')?joinClothCourtGround({scene,base,lots:townLots,floorY}):null;
const seatedWorkStreets=joinedWalk&&opt.has('seated-work-streets')?seatWorkStreets({scene,base,floorY}):null;
const crossAndParkStonework=joinedWalk&&opt.has('cross-and-park-stonework')?fitCrossAndParkStonework({scene,floorY}):null;
const parkGroveFarrierRoof=parkGroveOn?{grove:buildParkGrove({scene,floorY}),farrier:fitFarrierWeatherRoof({scene,lots:townLots,floorY})}:null;
const parkSouthArcade=blockStudyProof&&joinedWalk&&opt.has('park-drying-arcades')?buildParkSouthWeatherRoof({scene,lot:townLots[29],floorY,drafter:arcadeDrafter,prism:arcadePrism}):null;
const routeProof=opt.has('route-review')?reviewRouteContinuity({scene,base,floorWest:floorY,floorEast:eastProof?.floorEast}):null;
Object.assign(allAudit,routeProof?.photos);
window.routeReview=()=>routeProof;
window.lotAudit=()=>choices;
window.lotSurvey=()=>representative();
let zoneMorningAir=null;
let junctionCrosslight=null;
let shardbreakWideLight=null;
let crossZoneShadowAtlas=null;
let civicRevealLight=null;
let northRidingLight=null;
let crossTownObliqueLight=null;
let westWorkingWalkShadowFrames=0;
let parkGardenSunbreak=null;
const wardView=(key,eye,aim,f)=>{
 camera.position.fromArray(eye);camera.fov=f;camera.updateProjectionMatrix();camera.lookAt(...aim);
 const a=eye[0],b=eye[2];const [sx,sy,sz]=(junctionCrosslight?.active?junctionCrosslight.sunOffset:null)??(zoneMorningAir?.active?zoneMorningAir.sunOffset:null)??(weatherShown?weatherLook?.sunOffset:null)??marketBasin?.sunOffset??townContact?.sunOffset??wardLighting?.sunOffset??[-25,44,23];if(!crossTownObliqueLight?.place()&&!northRidingLight?.place()&&!civicRevealLight?.place()&&!parkGardenSunbreak?.place()&&!crossZoneShadowAtlas?.place(eye,[sx,sy,sz])&&!shardbreakWideLight?.place([sx,sy,sz])){sun.target.position.set(a,0,b);sun.position.set(a+sx,sy,b+sz);}
 if(key==="working-watercourt"&&opt.has("west-living-walk")){
  // The signed town sun is fixed. Refresh occasional moving trade/water
  // shadows rather than rebuilding the whole city shadow on every control frame.
  renderer.shadowMap.autoUpdate=false;
  renderer.shadowMap.needsUpdate=(westWorkingWalkShadowFrames++%18)===0;
 }
 scene.updateMatrixWorld(true);
 renderReview();shardbreakWideLight?.after();northRidingLight?.after();
 return {key,draws:renderer.info.render.calls,triangles:renderer.info.render.triangles};
};
// Repeat the supported historic corner framing without re-scouting the modified walls.
const clothRouteSeats=opt.has('cloth-court-route-audit')?{
 'cloth-27-north-east-audit':{eye:[-112.37,1.712000000104308,17.93],aim:[-113.03,2.85,20.75],f:70},
 'dyers-28-west-audit':{eye:[-113.326,1.712000000104308,17.93],aim:[-111.60,2.53,22.17],f:66},
}:{};
for(const [key,v] of Object.entries(clothRouteSeats)){
 const y=floorY(v.eye[0],v.eye[2]);
 if(y===null||Math.abs(v.eye[1]-y-1.7)>.003)throw Error('Cloth audit seat lost support: '+key);
}
const fixedTradeSeats=opt.has('two-trade-rear-review')?{
 'street-lot-27-north':{eye:[-126.6,1.712000000104308,14.9],aim:[-122.65,2.85,20],f:72},
}:{};
for(const [key,v] of Object.entries(fixedTradeSeats)){
 const y=floorY(v.eye[0],v.eye[2]);
 if(y===null||Math.abs(v.eye[1]-y-1.7)>.003)throw Error('Trade rear camera lost support: '+key);
}
const fixedMarketRoofs=opt.has('market-roof-review')?{
 "lot-24-north-west": {
  "eye": [
   -69.66690475583121,
   1.7700000002980232,
   -35.11126983722081
  ],
  "aim": [
   -65.27,
   3.12,
   -32.27
  ],
  "f": 64,
  "support": 0.07000000029802322,
  "reach": 5.5,
  "offset": -1.1
 },
 "lot-25-north-east": {
  "eye": [
   -35.2824855787278,
   1.7500000007450578,
   -38.7175144212722
  ],
  "aim": [
   -41.73,
   3.12,
   -32.27
  ],
  "f": 64,
  "support": 0.05000000074505795,
  "reach": 9.5,
  "offset": 0
 }
}:{};
for(const [key,v] of Object.entries(fixedMarketRoofs)){
 const y=floorY(v.eye[0],v.eye[2]);
 if(y===null||Math.abs(y-v.support)>.003||Math.abs(v.eye[1]-y-1.7)>.003)throw Error('Market roof camera lost support: '+key);
}
const fixedMarketSeats=opt.has('market-corner-review')?{
 "lot-01-south-east":{"eye":[-46.793398282201785,1.7900000035762786,4.206601717798213],"aim":[-57.699999999999996,3.2,-6.7],"f":67,"support":0.09000000357627869},
 "corner-lot-01-south-west":{"eye":[-82.20660171779821,1.7560000017285347,4.206601717798213],"aim":[-71.3,3.2,-6.7],"f":67,"support":0.0560000017285347},
 "corner-lot-03-south-east":{"eye":[-64.79339828220179,1.7560000017285347,4.206601717798213],"aim":[-75.7,2.66,-6.7],"f":67,"support":0.0560000017285347},
 "corner-lot-03-south-west":{"eye":[-99.20660171779821,1.7560000017285347,4.206601717798213],"aim":[-88.3,2.66,-6.7],"f":67,"support":0.0560000017285347},
}:{};
for(const [key,v] of Object.entries(fixedMarketSeats)){
 const ground=floorY(v.eye[0],v.eye[2]);
 if(ground===null||Math.abs(ground-v.support)>.003||Math.abs(v.eye[1]-v.support-1.7)>.003)throw Error('Market reference seat lost native support: '+key);
}
const weighWest=opt.has("lease-west-review")?{"street-lot-05-west":{eye:[-126.6,1.712000000104308,12],aim:[-120,2.66,12],f:72}}:{};
for(const p of Object.values(weighWest)){const y=floorY(p.eye[0],p.eye[2]);if(y===null||Math.abs(p.eye[1]-y-1.7)>.003)throw Error('Weigh House seat no longer supported');}
const gatehouseSeats=opt.has("civic-arris-review")?{
 "lot-08-south-west": {
  "eye": [
   -22.717514421272202,
   1.7900000035762784,
   -0.28248557872779845
  ],
  "aim": [
   -16.27,
   3.12,
   -6.73
  ],
  "f": 64,
  "support": 0.09000000357627858
 },
 "lot-09-north-west": {
  "eye": [
   -22.717514421272202,
   1.7900000035762784,
   0.28248557872779845
  ],
  "aim": [
   -16.27,
   3.12,
   6.73
  ],
  "f": 64,
  "support": 0.09000000357627858
 },
 "street-lot-08-south": {
  "eye": [
   -12.5,
   1.7820000022649765,
   6
  ],
  "aim": [
   -12.5,
   3.22,
   -7
  ],
  "f": 66,
  "support": 0.0820000022649765
 },
 "street-lot-09-north": {
  "eye": [
   -12.5,
   1.7820000022649765,
   -6
  ],
  "aim": [
   -12.5,
   3.22,
   7
  ],
  "f": 66,
  "support": 0.0820000022649765
 }
}:{};
for(const [key,p] of Object.entries(gatehouseSeats)){
 const y=floorY(p.eye[0],p.eye[2]);
 if(y===null||Math.abs(y-p.support)>.003||Math.abs(p.eye[1]-y-1.7)>.003)throw Error('Civic camera lost native support: '+key);
}
const stableRoofSeats=opt.has('stable-roof-review')?Object.fromEntries([
 ['stable-roof-north-establishing',-35.1,-57.86,[-18.9,4.45,-54.6],58],
 ['stable-roof-south-establishing',-31.65,-33.65,[-18.9,4.52,-38.3],58],
].map(([name,x,z,aim,f])=>{
 const ground=floorY(x,z);
 if(ground===null||ground<-.07||ground>.22)throw Error('Stable roof review seat has no native footway: '+[name,ground]);
 const eye=[x,ground+1.7,z];
 footprints.push({name,eye,target:aim,ground,stage:'staged; original floor support'});
 return [name,{eye,aim,f}];
})):{};
const northwestWorkSeats=opt.has("northwest-workyard-review")?{
 "street-lot-13-south": {
  "eye": [
   -126.6,
   1.712000000104308,
   -25.5
  ],
  "aim": [
   -122.65,
   2.85,
   -36
  ],
  "f": 66,
  "support": 0.012000000104308128
 },
 "street-lot-14-south": {
  "eye": [
   -101.7,
   1.712000000104308,
   -20
  ],
  "aim": [
   -102.77,
   3.22,
   -36
  ],
  "f": 66,
  "support": 0.012000000104308128
 },
 "lot-13-south-east": {
  "eye": [
   -106.4916381745568,
   1.712000000104308,
   -28.0733329828988
  ],
  "aim": [
   -111.73,
   3.0749999999999997,
   -35.73
  ],
  "f": 64,
  "support": 0.012000000104308128
 },
 "corner-lot-14-south-east": {
  "eye": [
   -92.18751083189721,
   1.7700000002980232,
   -25.793398282201785
  ],
  "aim": [
   -99.7,
   3.2,
   -36.699999999999996
  ],
  "f": 67,
  "support": 0.07000000029802322
 }
}:{};
for(const [key,p] of Object.entries(northwestWorkSeats)){
 const y=floorY(p.eye[0],p.eye[2]);
 if(y===null||Math.abs(y-p.support)>.003||Math.abs(p.eye[1]-y-1.7)>.003)throw Error('Northwest workyard seat lost original support '+key);
}
if(joinedWalk&&opt.has("portrait-corner-preflight"))window.preflightPortraitCorners=targets=>preflightPortraitFacades({scene,lots:townLots,floorY,targets,corners:true});
if(joinedWalk&&opt.has("portrait-facade-preflight"))window.preflightPortraitFacades=targets=>preflightPortraitFacades({scene,lots:townLots,floorY,targets});
window.reviewAt=key=>{
 const p=(joinedSurvey?townWalkStops.find(s=>s.key===key):null)??northwestWorkSeats[key]??stableRoofSeats[key]??gatehouseSeats[key]??weighWest[key]??clothRouteSeats[key]??fixedTradeSeats[key]??fixedMarketRoofs[key]??fixedMarketSeats[key]??poses[key]??allAudit[key];if(!p)throw Error('Unknown review key '+key);
 return wardView(key,viewSeats.get(key)??p.eye,p.aim,p.f);
};
window.walkTown=(route,u)=>{
 if(!joinedSurvey)throw Error('Town walk camera is only available in the town comparison');
 const q=townWalkSeat(route,Number(u),floorY);
 return {...wardView(route,q.eye,q.aim,61),...q};
};
window.walkWard=t=>{
 if(!blockStudy)throw Error('Ward walk is only available in the comparison preview');
 const u=T.MathUtils.clamp(Number(t),0,1);
 const x=-98.35-26.13*u,z=34.05+.23*Math.sin(u*3.6);
 const y=floorY(x,z);
 if(y===null||y<-.07||y>.23)throw Error('No original support under ward comparison camera');
 const aim=[Math.max(-127.38,x-7.8),2.5+.28*Math.sin(4.37*u),34.09+1.16*Math.sin(6.4*u)];
 return {...wardView('walk-ward',[x,y+1.7,z],aim,63),u,eye:[x,y+1.7,z],aim,sourceFloor:y};
};
const northCourtGranary=granaryMode?rebuildNorthCourtGranary({scene,base,lots:townLots,floorY,westAlreadyDressed:!!northLaneCorner}):null;
const gateApproachFabric=joinedWalk&&opt.has('gate-approach-fabric')?resurfaceGateApproaches({scene,floorY}):null;
const streetWeatherRooms=joinedWalk&&opt.has('street-weather-rooms')?buildStreetWeatherRooms({scene,lots:townLots,floorY}):null;
const tradeRouteLandmarks=joinedWalk&&opt.has("trade-route-landmarks")?buildTradeRouteLandmarks({scene,lots:townLots,floorY}):null;
const gateRainBanks=joinedWalk&&opt.has('gate-rain-banks')?{banks:buildGateRainBanks({scene,base,floorY}),entrance:wearWestEntrance(scene)}:null;
const workingCornerVaults=joinedWalk&&opt.has('working-corner-vaults')?{pump:fitPumpPressureGallery({scene,lots:townLots,floorY}),canopy:fitServiceCanopy({scene,lots:townLots,floorY})}:null;
const marketGardenCorners=joinedWalk&&opt.has('market-garden-corners')?buildMarketGardenCorners({scene,lots:townLots,floorY}):null;
const weighDyeReturns=joinedWalk&&opt.has('weigh-dye-returns')?{build:rebuildWeighDyeReturns({scene,lots:townLots,floorY}),aprons:seatWeighDyeAprons(scene)}:null;
const alleyWorkEdges=joinedWalk&&opt.has('alley-work-edges')?{built:rebuildAlleyWorkEdges({scene,lots:townLots,floorY,wheelwrightWorks:opt.has('wheelwright-works')&&opt.has('northwest-workyard')}),street:fitAlleyStreetFabric({base,scene})}:null;
const townStreetStitches=joinedWalk&&opt.has('town-street-stitches')?fitTownStreetStitches({base,scene,floorY}):null;
const landingStyle=opt.get('gate-landing-silhouettes');
const gateLandingSilhouettes=joinedWalk&&landingStyle?rebuildGateLandingSilhouettes({scene,base,floorY,style:landingStyle}):null;
const rangeCivicFabric=joinedWalk&&opt.has('range-civic-fabric')?fitRangeCivicFabric(scene):null;
if(curtainHouses&&opt.has('curtain-service-ends'))curtainHouses.surface=buildCurtainWorkLanes({scene,floorY});
const approachCuttings=joinedWalk&&opt.has('approach-cuttings')?buildApproachCuttings({scene,base,floorY}):null;
const gateFoothillFolds=joinedWalk&&opt.has('gate-foothill-folds')?buildGateFoothillFolds({base,scene,floorY}):null;
const marketFrontageShelves=joinedWalk&&opt.has('market-frontage-shelves')?fitMarketFrontageShelves({scene,lots:townLots,floorY}):null;
if(parkGateBankLayer)scene.add(parkGateBankLayer);
const gateRoadReaches=joinedWalk&&opt.has('gate-road-reaches')?buildGateRoadReaches({base,scene,floorY}):null;
const marketCivicAxis=joinedWalk&&opt.has('market-civic-axis')?{rig:hangMarketAxis({scene}),ground:surfaceMarketAxis(scene),collar:finishCivicCollar(base)}:null;
const rangeLandingStructures=joinedWalk&&opt.has('range-landing-structures')?buildRangeLandingStructures({scene,base,floorY}):null;
const rangeLandingSurface=rangeLandingStructures?surfaceRangeLanding(scene):null;
const rangeCourtStonework=joinedWalk&&opt.has('range-court-stonework')?layRangeCourtStonework({scene,floorY}):null;
const civicOpenMarket=joinedWalk&&opt.has('civic-open-market')?openCivicMarket({scene,base,floorY}):null;
const stableLaneLoft=joinedWalk&&opt.has('stable-lane-pasture')?buildStableLaneLoft({scene,base,floorY}):null;
const stablePasture=stableLaneLoft?shapeStablePasture({scene,base,floorY}):null;
const moversDispatchFeet=joinedWalk&&opt.has('movers-dispatch-approach')?buildMoversDispatchFeet({scene,base,floorY}):null;
const moversDispatchRoad=moversDispatchFeet?joinMoversDispatchRoad(scene):null;
const eastWoodlandVerge=joinedWalk&&eastProof&&opt.has('east-woodland-verge')?buildEastWoodlandVerge({scene,sample:eastProof.sampleEast}):null;
const eastWoodlandRoad=eastWoodlandVerge?easeEastWoodlandRoad(scene):null;
const westMarketCarriageway=joinedWalk&&opt.has('west-market-carriageway')?fitWestMarketCarriageway({scene,floorY}):null;
if(westMarketCarriageway&&opt.has("journey-west-weathered-road"))window.wildshardWestRoadFinishReview=(shot,on)=>{
 westMarketCarriageway.toggle(on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const seats={gate:[[ -125,2.03,.91],[-108,4.26,.36]],yards:[[-114.7,1.91,-2.87],[-94.6,3.39,.96]],
  guild:[[-87.8,1.89,1.73],[-71.9,3.55,.85]],boundary:[[-74.3,1.9,.75],[-59.4,4.25,1.23]]};
 const pos=seats[shot];if(!pos)throw Error("Unknown West carriageway comparison "+shot);
 const {toggle,...measurements}=westMarketCarriageway;
 return {...wardView(shot,pos[0],pos[1],65),carriageway:measurements};
};
if(eastYardEavesLayer)scene.add(eastYardEavesLayer);
const craftCourt=joinedWalk&&opt.has('south-cross-craft-fronts')?joinSouthCrossCraftCourt({scene,floorY}):null;
const serviceCornerPier=joinedWalk&&opt.has('service-dye-corners')&&northServiceHouses?fitServiceCornerPier({scene,lots:townLots,floorY,drafter:servicePierDraft}):null;
const waterworksApron=streetWeatherRooms&&opt.has('exchange-records-water-apron')?layWaterworksApron({scene,lots:townLots,floorY,drafter:servicePierDraft,surf:apronSurf}):null;
const newSouthBlindTurn=joinedWalk&&opt.has('back-lane-works')?dressSouthBlindTurn({scene,lots:townLots,floorY,drafter:servicePierDraft,surf:apronSurf}):null;
const northBackLaneJoin=joinedWalk&&opt.has('back-lane-works')?knitNorthBackLane({scene,lots:townLots,floorY,drafter:servicePierDraft,surf:apronSurf}):null;
const gateWorkyardRoofs=joinedWalk&&opt.has('gate-workyard-roofs')?fitGateWorkyardRoofs({scene,lots:townLots,floorY}):null;
const marketStreetSails=mainStreet&&joinedWalk&&opt.has("market-street-sails")?hangMarketStreetSails({scene,lots:townLots,floorY}):null;
const gateHorizonGroves=joinedWalk&&opt.has('gate-horizon-groves')?buildGateHorizonGroves({scene,base,floorY,roundedPark:opt.has("park-rounded-crowns")}):null;
const workingFrontHoods=joinedWalk&&opt.has("working-front-hoods")?buildWorkingFrontHoods({scene,lots:townLots}):null;
const gatePavedLandings=joinedWalk&&opt.has("gate-paved-landings")?surfaceGatePavedLandings({scene,floorY}):null;
const arrivalExchangeCanopies=joinedWalk&&opt.has("arrival-exchange-canopies")?buildArrivalExchangeCanopies({scene,base,lots:townLots}):null;
let weatherLook=null,weatherShown=false;
const marketBasin=joinedWalk&&opt.has("market-basin")?buildMarketBasin({scene,base,sun,renderer,splitMarketCloth:opt.has("civic-dyers-vaults")}):null;
if(marketBasin)window.marketBasinCamera=(shot,u)=>{
 const q=Math.min(1,Math.max(0,Number(u))),s=q*q*(3-2*q);
 const lerp=(a,b)=>a.map((x,i)=>T.MathUtils.lerp(x,b[i],s));
 if(shot==="skyline")return wardView(shot,lerp([-145,39,-23],[-123,35,-17]),lerp([-57,11,1],[-51,12,1]),57);
 if(shot==="gate"||shot==="market"){
  const x=shot==="gate"?T.MathUtils.lerp(-132,-110,q):T.MathUtils.lerp(-93,-57,q);
  const z=.26*Math.sin(q*Math.PI),g=floorY(x,z);
  if(g===null||g<-.10||g>.25)throw Error("Arrival footage lost its native floor");
  return wardView(shot,[x,g+1.70,z],shot==="gate"?[x+23,3.17,.07]:[-34,7.2,0],60);
 }
 if(shot==="beacon")return wardView(shot,lerp([-56,8.8,-10.2],[-46,18.5,-4.9]),[-32,18.8,1],55);
 throw Error("Unknown Market Basin review shot "+shot);
};
const workingWatercourt=marketBasin&&opt.has("working-watercourt")?buildWorkingWatercourt({scene,civicBridgework:opt.has("civic-watercourt-bridgework")}):null;
const pumpWorkroom=workingWatercourt&&opt.has("pump-workroom")?buildPumpWorkroom({scene}):null;
if(pumpWorkroom)window.pumpWorkroomCamera=(key)=>{
 if(key==='threshold')return wardView(key,[-41.56,1.94,25.74],[-48.32,2.18,27.66],72);
 if(key==='inside')return wardView(key,[-43.57,1.93,26.10],[-48.11,2.22,27.20],74);
 if(key==='back-to-canal')return wardView(key,[-43.56,1.93,25.93],[-39.31,2.06,25.97],71);
 throw Error('Unknown pump workroom camera '+key);
};
if(workingWatercourt&&opt.has("watercourt-play")){
 const player=mountWatercourtWalk({floorY,render:(eye,aim)=>{
  if(opt.has("west-living-walk"))window.advanceWestStreetTrades?.(performance.now());
  return wardView("working-watercourt",eye,aim,66);
 },workroom:!!pumpWorkroom,arrival:opt.has('arrival-play'),adaptiveArrivalFrame:opt.has("west-living-walk"),toggleWater:()=>{const open=workingWatercourt.toggle();pumpWorkroom?.throttle(open);return open;},tickWater:t=>{workingWatercourt.setTime(t);pumpWorkroom?.tick(t);}});window.watercourtPlayer=player;
}
const basinCatchment=marketBasin&&opt.has("basin-catchment")?buildBasinCatchment({scene}):null;
const eastWaterArch=eastProof&&marketBasin&&opt.has("east-water-arch")?buildEastWaterArch({scene,sampleEast:eastProof.sampleEast}):null;
if(eastWaterArch)window.eastWaterArchReview=(shot,visible)=>{
 scene.getObjectByName("East verge · Braided Weir aqueduct").visible=!!visible;
 if(shot==="road")return wardView(shot,[27.4,1.79,.29],[79,6.9,1.09],59);
 if(shot==="foothill")return wardView(shot,[31,20.2,-33.7],[79,8,2.3],58);
 throw Error("Unknown East Water Arch view "+shot);
};
const cliffCistern=marketBasin&&opt.has("cliff-cistern")?buildCliffCistern({scene}):null;
if(cliffCistern)window.cliffCisternReview=(shot,visible)=>{
 scene.getObjectByName("Shardbreak Cistern · galleries and waterkeepers’ ledges").visible=!!visible;
 if(shot==="switchyard")return wardView(shot,[39,16,-26],[109,29,-12],51);
 if(shot==="basin")return wardView(shot,[-81,36,-38],[91,29,-7],48);
 throw Error("Unknown Shardbreak Cistern view "+shot);
};
const guildRebuiltShopfronts=marketBasin&&opt.has("guild-joined-shopfronts")?
 rebuildGuildShopfronts(scene,base,townLots,floorY):null;
if(guildRebuiltShopfronts)window.guildShopfrontsReview=(id,on)=>{
 guildRebuiltShopfronts.toggle(on);(crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const seats={north:[[-74.95,1.78,.14],[-63.94,1.84,-6.68]],south:[[-74.95,1.78,.14],[-62.94,1.84,6.68]],
  axial:[[-75.20,1.80,.42],[-34.2,6.88,.20]],street:[[-63.74,2.01,.57],[-56.19,4.66,.03]]};
 const p=seats[id];if(!p)throw Error("Unknown guild shopfront view "+id);
 return {...wardView(id,p[0],p[1],66),shopfronts:guildRebuiltShopfronts.receipt};
};
const guildMarketStreet=marketBasin&&opt.has("guild-market-street")?buildGuildMarketStreet({scene,floorY,lots:townLots}):null;
if(guildMarketStreet)window.guildMarketReview=(visible,camera)=>{scene.getObjectByName("Guild Market: five working frontages").visible=!!visible;return window.reviewAt(camera);};
if(marketBasin&&opt.has("shardbreak-weather")){
 weatherLook=fitShardbreakWeather({scene,sun,renderer,preset:opt.has('late-crosslight')?'lateCrosslight':'afterRain'});
 weatherShown=true;
 window.weatherReview=(shot,visible)=>{
  weatherLook.enable(visible);weatherShown=!!visible;
  if(shot==="trail")return wardView(shot,[-105,2.11,1.41],[-48,6.13,-.76],62);
  if(shot==="street-basin")return wardView(shot,[-84,34,-39],[98,28,-7],51);
  if(shot==="east-road")return wardView(shot,[27.4,1.79,.29],[79,6.9,1.09],59);
  throw Error("Unknown Shardbreak weather angle "+shot);
 };
}
const shardbreakPass=cliffCistern&&eastProof&&opt.has("shardbreak-passage")?installShardbreakPassage({scene,sampleEast:eastProof.sampleEast}):null;
if(shardbreakPass)window.shardbreakPassReview=(shot,visible)=>{
 shardbreakPass.enable(visible);
 if(shot==="road-reveal")return wardView(shot,[38,1.9,-.68],[100,5.66,.46],51);
 if(shot==="threshold")return wardView(shot,[81.2,2.0,.79],[107,5.80,.43],62);
 throw Error("Unknown Shardbreak Pass angle "+shot);
};
const eastEdgePlanting=eastProof&&marketBasin&&opt.has("east-edge-planting")?buildEastEdgePlanting({scene,sampleEast:eastProof.sampleEast}):null;
if(eastEdgePlanting)window.eastPlantingReview=(shot,visible)=>{
 scene.getObjectByName("East Verge · bluegrass, brake fern and rosebay").visible=!!visible;
 if(shot==="shoulder")return wardView(shot,[38.7,1.86,6.13],[58.3,3.05,12.2],60);
 throw Error("Unknown East planting angle "+shot);
};
const parkConservatory=joinedWalk&&opt.has("park-conservatory")?(()=>{
 const protectedFloors=[],obstructions=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh)return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.z<89||b.min.z>133||b.max.x<-135||b.min.x>-104)return;
  if(/road|route|observation_path|station|threshold|footpath|pad/i.test(o.name)&&b.min.y<.63)protectedFloors.push({o,b});
  if(b.max.y>.18&&b.min.y<11.4)obstructions.push({o,b});
 });
 const r=new T.Raycaster(),temp=new T.Vector3(),down=new T.Vector3(0,-1,0);
 const rayList=(data,x,z,y,limit)=>{
  const candidates=data.filter(({b})=>x>=b.min.x-.00001&&x<=b.max.x+.00001&&z>=b.min.z-.00001&&z<=b.max.z+.00001).map(({o})=>o);
  r.set(temp.set(x,y,z),down);r.far=limit;
  return r.intersectObjects(candidates,false)[0]??null;
 };
 return buildParkConservatory({scene,floorY,pathRay:(x,z)=>!!rayList(protectedFloors,x,z,.62,.90),
  isOccupied:(x,z,y)=>{const h=rayList(obstructions,x,z,11.5,11.6);return !!h&&h.point.y>y+.24;}});
})():null;
if(parkConservatory)window.parkConservatoryReview=(shot,visible)=>{
 scene.getObjectByName("Park orchard · vaulted propagation house").visible=!!visible;
 const [x,z0,z1]=parkConservatory.site,aim=[x,2.87,(z0+z1)/2];
 if(shot==="path")return wardView(shot,[x+8.3,2.13,z1+3.4],aim,63);
 if(shot==="meadow")return wardView(shot,[x-11.7,11.6,z0-11.5],aim,51);
 throw Error("Unknown Park conservatory angle "+shot);
};
const parkMeadowBasin=parkConservatory&&opt.has("park-meadow-basin")?(()=>{
 const ground=[],roads=[],blocking=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh)return;
  for(let p=o;p;p=p.parent)if(p.name==="Park orchard · vaulted propagation house")return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.x< -161||b.min.x> -100||b.max.z<83||b.min.z>145)return;
  const k=[o.name,o.parent?.name,o.material?.name].join(" ");
  if(/road|threshold|native.*route|footpath|observation_path/.test(o.name.toLowerCase())&&b.min.y<.51)roads.push({o,b});
  if(/ramp|landing pad|platform|ledge|vault|railing|fence|house/i.test(o.name)&&b.max.y>.13)blocking.push({o,b});
  if(b.min.y<.91&&/foothill|shelf|ground|terrain|meadow|bank|verge|raised|green|sod|earth|fold/i.test(k)&&!/trunk|sprig|tree|window|roof|awning|foliage|shrubs|grass blade|tuft|reeds|clumps|blossom/i.test(o.name))ground.push({o,b});
 });
 const ray=new T.Raycaster(),o=new T.Vector3(),direction=new T.Vector3(0,-1,0);
 const hit=(parts,x,z,y,far)=>{
  const candidates=parts.filter(({b})=>x>=b.min.x-.00001&&x<=b.max.x+.00001&&z>=b.min.z-.00001&&z<=b.max.z+.00001).map(({o})=>o);
  ray.set(o.set(x,y,z),direction);ray.far=far;return ray.intersectObjects(candidates,false)[0]??null;
 };
 const [cx,z0,z1]=parkConservatory.site;
 return buildParkMeadowBasin({scene,sampleNative:floorY,visibleGround:(x,z)=>hit(ground,x,z,7.9,8.25)?.point.y??floorY(x,z),
  standaloneObstacle:(x,z)=>!!hit(roads,x,z,.60,.91)||!!hit(blocking,x,z,5.25,5.75)});
})():null;
if(parkMeadowBasin)window.parkMeadowReview=(shot,visible)=>{
 scene.getObjectByName("Park meadow basin · harvest swales and soft terrain transition").visible=!!visible;
 const [x,z0,z1]=parkConservatory.site;
 if(shot==="arrival")return wardView(shot,[x+13.88,3.44,z1+3.78],[x+.65,1.44,z1-.92],64);
 if(shot==="meadow")return wardView(shot,[x+7.7,9.4,z1+14.3],[x-1.2,1.65,(z0+z1)/2],46);
 throw Error("Unknown Park meadow view "+shot);
};
const parkOrchardWindbreak=parkConservatory&&opt.has("park-orchard-windbreak")?(()=>{
 const [cx,z0,z1]=parkConservatory.site,ground=[],blockers=[];
 scene.updateMatrixWorld(true);
 scene.traverseVisible(o=>{
  if(!o.isMesh||o.isInstancedMesh)return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.x<cx-25||b.min.x>cx-4||b.max.z<z0-7||b.min.z>z1+8)return;
  const k=[o.name,o.parent?.name,o.material?.name].join(" ");
  if(/road|route|pad|platform|threshold|footpath|ramp/i.test(o.name)&&b.min.y<.86)blockers.push({o,b});
  if(/ground|terrain|ridge|meadow|shelf|gravel|grass|sand|bank|stone strata|foliage lines/i.test(k)&&
     !/trunk|branch|leaf|canopy|blade|roof|window|footway/i.test(o.name))ground.push({o,b});
 });
 const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
 const hit=(parts,x,z,origin,far)=>{
  const candidates=parts.filter(({b})=>x>=b.min.x-.00001&&x<=b.max.x+.00001&&z>=b.min.z-.00001&&z<=b.max.z+.00001).map(({o})=>o);
  ray.set(p.set(x,origin,z),down);ray.far=far;return ray.intersectObjects(candidates,false)[0]??null;
 };
 return buildParkOrchardWindbreak({scene,site:parkConservatory.site,nativeFloor:floorY,visibleFloor:(x,z)=>hit(ground,x,z,6.7,7.3)?.point.y??floorY(x,z),
  blocked:(x,z)=>[[-.67,0],[.67,0],[0,-.67],[0,.67],[0,0]].some(([a,b])=>!!hit(blockers,x+a,z+b,.61,.91))});
})():null;
if(parkOrchardWindbreak)window.parkWindbreakReview=(shot,visible)=>{
 scene.getObjectByName("Park orchard windbreak · ten coppiced amber pears").visible=!!visible;
 const [x,z0,z1]=parkConservatory.site;
 if(shot==="glasshouse")return wardView(shot,[x+11,2.08,z1+5.6],[x-6,3.26,z1-.7],66);
 if(shot==="walk")return wardView(shot,[x+6.7,2.03,z1+12.5],[x-10,3.27,(z0+z1)/2],56);
 throw Error("Unknown orchard windbreak shot "+shot);
};
const parkLaunchWallFacing=joinedWalk&&opt.has("park-launch-wall-facing")?rebuildParkLaunchWallFacing({scene,base}):null;
if(parkLaunchWallFacing)window.parkLaunchWallReview=(shot,visible)=>{
 parkLaunchWallFacing.toggle(visible);
 if(shot==="near")return wardView(shot,[-195.8,2.0,140.4],[-207,2.58,141.44],72);
 if(shot==="extent")return wardView(shot,[-168,5.02,145.4],[-207.56,2.78,142.11],66);
 throw Error("Unknown native launch wall angle "+shot);
};
const hoverYardSurface=joinedWalk&&opt.has("hover-yard-surface")?rebuildHoverYardSurface({base}):null;
if(hoverYardSurface)window.hoverYardSurfaceReview=(shot,visible)=>{
 hoverYardSurface.toggle(visible);
 if(shot==="approach")return wardView(shot,[-162.2,2.38,143.4],[-208,2.08,143.28],68);
 if(shot==="perimeter")return wardView(shot,[-155,9.5,162],[-205,2.48,144],60);
 throw Error("Unknown hover yard materials angle "+shot);
};
const rangeRainGardens=joinedWalk&&opt.has("range-rain-gardens")?(()=>{
 const placed=[],protectedPaths=[];
 scene.updateMatrixWorld(true);
 base.traverse(o=>{
  if(!o.isMesh)return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.x< -70||b.min.x> -14||b.max.z<63||b.min.z>97)return;
  const key=o.name+" "+String(o.material?.name??"").split(" · ")[0];
  if(/pathstone|pavers|furnish|planting|timber|border|seats|walls and|column|route/i.test(key)&&b.min.y<.95)protectedPaths.push({o,b});
 });
 scene.traverseVisible(o=>{
  if(!o.isMesh)return;
  const b=new T.Box3().setFromObject(o);
  if(b.max.x< -70||b.min.x> -14||b.max.z<63||b.min.z>97)return;
  if(b.max.y>.46&&b.min.y<1.33&&/trunk|bough|rail|bench|sign|board|pier|buttress|shelter|trough/i.test(o.name))placed.push({o,b});
 });
 const ray=new T.Raycaster(),p=new T.Vector3(),down=new T.Vector3(0,-1,0);
 const hit=(list,x,z,y,far)=>{
  const candidates=list.filter(({b})=>x>=b.min.x-.00001&&x<=b.max.x+.00001&&z>=b.min.z-.00001&&z<=b.max.z+.00001).map(({o})=>o);
  ray.set(p.set(x,y,z),down);ray.far=far;
  return ray.intersectObjects(candidates,false)[0]??null;
 };
 return buildRangeRainGardens({scene,floorY,conflicts:(x,z,y)=>hit(protectedPaths,x,z,1.49,1.78)?.object.name||hit(placed,x,z,1.75,Math.max(.12,1.63-(y??0)))?.object.name||false});
})():null;
if(rangeRainGardens)window.rangeRainGardenReview=(shot,visible)=>{
 rangeRainGardens.root.visible=!!visible;
 if(shot==="gate")return wardView(shot,[-36.24,1.69,57.05],[-36.1,.79,76.3],69);
 const [west,east]=rangeRainGardens.receipt.reports;
 if(shot==="arrival")return wardView(shot,[-36.35,3.51,62.91],[-40.4,.67,74],78);
 if(shot==="west")return wardView(shot,[west.position[0]-6.5,2.62,west.position[2]+6.76],[west.position[0]+.15,.60,west.position[2]-.38],61);
 throw Error("Unknown Range collector angle "+shot);
};
const rangeSouthEscarpment=joinedWalk&&opt.has("range-south-escarpment")?buildRangeSouthEscarpment(scene,base):null;
if(rangeSouthEscarpment)window.rangeEscarpmentReview=(shot,visible)=>{
 rangeSouthEscarpment.root.visible=!!visible;
 if(shot==="threshold")return wardView(shot,[-35.9,1.71,57.35],[-36,7.3,116],68);
 if(shot==="south-walk")return wardView(shot,[-50.7,1.88,119.85],[-41.2,18.6,247],65);
 if(shot==="whole-basin")return wardView(shot,[-63.1,21.8,89.1],[-47.8,13.9,207.4],65);
 throw Error("Unknown South Range horizon angle "+shot);
};
const rangeLandingStoneSpread=joinedWalk&&opt.has("range-landing-stone-spread")?buildRangeLandingStoneSpread({base}):null;
if(rangeLandingStoneSpread)window.rangeLandingStoneReview=(shot,visible)=>{
 rangeLandingStoneSpread.toggle(visible);
 if(shot==="arrival")return wardView(shot,[-36.35,3.51,62.91],[-40.4,.67,74],78);
 if(shot==="crossing")return wardView(shot,[-33.9,2.44,72.9],[-41.12,.9,84.6],69);
 throw Error("Unknown Range crossing surface angle "+shot);
};
const rangeEasternFolds=joinedWalk&&opt.has("range-eastern-folds")?buildRangeEasternFolds(scene,base):null;
if(rangeEasternFolds)window.rangeEasternFoldsReview=(shot,visible)=>{
 rangeEasternFolds.root.visible=visible;
 if(shot==="yard-crossing")return wardView(shot,[-58.4,2.2,220.5],[23.1,8.7,182.8],71);
 if(shot==="south-rim")return wardView(shot,[-32,31,178.5],[31.4,7,225.5],69);
 if(shot==="landing-far")return wardView(shot,[-56.5,2.03,115.4],[45.8,10.1,177],66);
 throw Error("Unknown eastern folds angle "+shot);
};
if(gateHorizonGroves?.roundedPark)window.parkOrchardCrownReview=(shot,visible)=>{
 gateHorizonGroves.toggleParkCrown(visible);
 if(shot==="grove")return wardView(shot,[-92.2,1.7,87.5],[-83.8,2.4,90.7],62);
 if(shot==="arrival")return wardView(shot,[-94.15,1.72,76.1],[-84.9,2.78,89.6],65);
 if(shot==="outward")return wardView(shot,[-94.9,1.76,82.7],[-88,3.4,91.2],70);
 throw Error("Unknown Park orchard crown angle "+shot);
};
const northPastureFabric=joinedWalk&&opt.has("north-pasture-fabric")?buildNorthPastureFabric({scene,base,support:scanNorthPastureGround(base)}):null;
if(northPastureFabric)window.northPastureReview=(shot,enabled)=>{
 northPastureFabric.toggle(enabled);
 if(shot==="stable-reveal")return wardView(shot,[-36.2,1.75,-62.5],[-40.8,2.1,-101.4],62);
 if(shot==="central-route")return wardView(shot,[-42.04,1.75,-94.4],[-45.25,2.26,-137],62);
 if(shot==="north-pastures")return wardView(shot,[-57,22,-67],[-57,4,-115],65);
 throw Error("Unknown north pasture angle "+shot);
};
const rangeTrialFabric=joinedWalk&&opt.has("range-trial-fabric")?buildRangeTrialFabric({scene,base}):null;
if(rangeTrialFabric)window.rangeTrialFabricReview=(shot,enabled)=>{
 rangeTrialFabric.toggle(enabled);
 if(shot==="crossing")return wardView(shot,[-58.4,2.2,220.5],[23.1,8.7,182.8],71);
 if(shot==="ramp")return wardView(shot,[-42.4,1.80,203.5],[-29.85,2.9,195.55],65);
 if(shot==="whole-yard")return wardView(shot,[-59.6,20.2,215.4],[-51.3,4.8,191.9],67);
 throw Error("Unknown trial-yard study camera "+shot);
};
const stablePaddockThreshold=joinedWalk&&opt.has("stable-paddock-threshold")?buildStablePaddockThreshold({scene,base}):null;
if(stablePaddockThreshold)window.stablePaddockThresholdReview=(shot,enabled)=>{
 stablePaddockThreshold.toggle(enabled);
 if(shot==="open-gate")return wardView(shot,[-36.2,1.75,-62.5],[-36,2.0,-80.7],62);
 if(shot==="paddock-facing-town")return wardView(shot,[-37.85,1.78,-83.4],[-37.11,2.28,-66.3],62);
 if(shot==="timber-siding")return wardView(shot,[-40.35,1.75,-76.85],[-47.0,1.6,-72.14],66);
 throw Error("Unknown stable paddock threshold angle "+shot);
};
if(joinedWalk&&opt.has("zone-morning-air")){zoneMorningAir=buildZoneMorningAir({scene,sun,renderer});zoneMorningAir.enable(!opt.has("zone-air-proof"));}
if(zoneMorningAir)window.zoneMorningAirReview=(shot,enabled)=>{
 zoneMorningAir.enable(enabled);
 if(shot==="west-arrival")return wardView(shot,[-105,2.11,1.41],[-48,6.13,-.76],62);
 if(shot==="market")return wardView(shot,[-86,12.2,-26.5],[-43.0,4.3,-2.5],59);
 if(shot==="park")return wardView(shot,[-94.15,1.72,76.1],[-84.9,2.78,89.6],65);
 if(shot==="range")return wardView(shot,[-35.9,1.71,57.35],[-36,7.3,116],68);
 throw Error("Unknown wide morning atmosphere study "+shot);
};
const rangeTrialVerge=joinedWalk&&opt.has("range-trial-verge")?buildRangeTrialVerge({scene,base,support:scanTrialVerge(base)}):null;
if(rangeTrialVerge)window.rangeTrialVergeReview=(shot,enabled)=>{
 rangeTrialVerge.toggle(enabled);
 if(shot==="whole-yard")return wardView(shot,[-59.6,20.2,215.4],[-51.3,4.8,191.9],67);
 if(shot==="east-rill")return wardView(shot,[-17,1.88,207.2],[-3.8,1.36,216.13],65);
 if(shot==="south-rill")return wardView(shot,[-41.52,1.72,230.8],[-31.1,1.12,241.4],64);
 throw Error("Unknown trial-yard verge study camera "+shot);
};
const northCourseStartHall=joinedWalk&&opt.has("north-course-start-hall")?buildNorthCourseStartHall({scene,base}):null;
if(northCourseStartHall)window.northCourseHallReview=(shot,enabled)=>{
 northCourseStartHall.toggle(enabled);
 if(shot==="chute")return wardView(shot,[-47.20,1.86,-133.08],[-79.8,3.7,-148.0],57);
 if(shot==="timed-start")return wardView(shot,[-63.5,1.86,-148.0],[-80.1,3.72,-148.0],64);
 if(shot==="west-return")return wardView(shot,[-94.0,3.25,-156.07],[-80.1,4.64,-148.0],61);
 throw Error("Unknown north course hall camera "+shot);
};
const northCourseGround=joinedWalk&&opt.has("north-course-ground")?buildNorthCourseGround(base,{brokenGravel:opt.has("north-paddock-meadow-ribbons")}):null;
if(northCourseGround)window.northCourseGroundReview=(shot,enabled)=>{
 northCourseGround.toggle(enabled);
 if(shot==="paddock-chute")return wardView(shot,[-39.4,1.84,-117.9],[-41.0,1.90,-148.0],63);
 if(shot==="timed-riding-line")return wardView(shot,[-62.6,1.77,-149.8],[-80.0,3.01,-147.5],63);
 if(shot==="oval-turn")return wardView(shot,[-32,17,-191],[-14,2,-162],72);
 throw Error("Unknown riding-course surface camera "+shot);
};
const paddockOakCrowns=joinedWalk&&opt.has("paddock-oak-crowns")?buildPaddockOakCrowns(scene,base):null;
if(paddockOakCrowns)window.paddockOakCrownReview=(shot,enabled)=>{
 paddockOakCrowns.toggle(enabled);
 if(shot==="stable-shade")return wardView(shot,[-39.8,1.74,-62.5],[-46.2,2.7,-67.2],65);
 if(shot==="paddock-line")return wardView(shot,[-42.04,1.75,-94.4],[-45.25,2.26,-137],62);
 if(shot==="chute-shade")return wardView(shot,[-47.2,1.86,-133.08],[-64.8,3.9,-141.0],60);
 throw Error("Unknown Stable oak camera "+shot);
};
const moversCourseMaterials=joinedWalk&&opt.has("movers-course-materials")?buildMoversCourseMaterials(base):null;
if(moversCourseMaterials)window.moversCourseMaterialsReview=(shot,enabled)=>{
 moversCourseMaterials.toggle(enabled);
 if(shot==="station-threshold")return wardView(shot,[-91.5,1.7,-87.8],[-118,5.2,-102.2],63);
 if(shot==="course-face")return wardView(shot,[-120,17.6,-87.4],[-136,4,-103],56);
 if(shot==="whole-course")return wardView(shot,[-125,29.2,-74.5],[-125,10.1,-103.5],69);
 throw Error("Unknown Movers course material camera "+shot);
};
const northCourseSawtooth=joinedWalk&&opt.has("north-course-sawtooth")?buildNorthCourseSawtooth(scene,base):null;
if(northCourseSawtooth)window.northCourseSawtoothReview=(shot,enabled)=>{
 northCourseSawtooth.root.visible=!!enabled;
 if(shot==="riding-reveal")return wardView(shot,[-95,1.83,-147.6],[-128,8.8,-244],67);
 if(shot==="outer-oval")return wardView(shot,[-132,2.11,-222.9],[-128,16.9,-297.7],65);
 if(shot==="ridge-and-oval")return wardView(shot,[-110,24.4,-155],[-117.7,17.2,-261.7],69);
 throw Error("Unknown north course ridge view "+shot);
};
const northernRidingMeadow=joinedWalk&&opt.has("north-riding-meadow")?buildNorthernRidingMeadow(base):null;
if(northernRidingMeadow)window.northernRidingMeadowReview=(shot,enabled)=>{
 northernRidingMeadow.toggle(enabled);
 if(shot==="oval-shoulder")return wardView(shot,[-63,1.83,-151.1],[-110,3.0,-167.3],67);
 if(shot==="near-pasture")return wardView(shot,[-95,10.0,-146.3],[-143,7.5,-195.8],63);
 if(shot==="whole-oval")return wardView(shot,[-94,25,-189],[-113,11.3,-234],68);
 throw Error("Unknown north riding meadow camera "+shot);
};
const westTowerCrown=joinedWalk&&opt.has("west-tower-crown")?buildWestTowerCrown(scene,base):null;
if(westTowerCrown)window.westTowerCrownReview=(shot,enabled)=>{
 westTowerCrown.toggle(enabled);
 if(shot==="west-ascent")return wardView(shot,[-179.2,1.83,-24],[-216,27.2,-35.3],66);
 if(shot==="west-roofline")return wardView(shot,[-169,28.5,-10.9],[-218,35,-35.7],59);
 if(shot==="north-return")return wardView(shot,[-113.8,16,-118.6],[-209.5,31.5,-36],57);
 throw Error("Unknown West crown skyline camera "+shot);
};
const junctionTankFabric=joinedWalk&&opt.has("junction-tank-fabric")?buildJunctionTankFabric(scene,base):null;
if(junctionTankFabric)window.junctionTankFabricReview=(shot,enabled)=>{
 junctionTankFabric.toggle(enabled);
 if(shot==="distant-landmark")return wardView(shot,[-91.5,1.7,-87.8],[-118,5.2,-102.2],63);
 if(shot==="reservoir-arrival")return wardView(shot,[-165.8,3.4,-72.5],[-203,10.6,-102.3],64);
 if(shot==="roof-ring")return wardView(shot,[-186.1,26.2,-77.4],[-205.4,12,-105.0],63);
 throw Error("Unknown junction tank study camera "+shot);
};
const junctionBridgeTrusses=joinedWalk&&opt.has("junction-bridge-trusses")?buildJunctionBridgeTrusses(scene,base):null;
if(junctionBridgeTrusses)window.junctionBridgeTrussesReview=(shot,enabled)=>{
 junctionBridgeTrusses.toggle(enabled);
 if(shot==="reservoir-approach")return wardView(shot,[-166,4.5,-86.2],[-185.8,14.4,-103.8],67);
 if(shot==="bridge-from-below")return wardView(shot,[-176.5,7.5,-92],[-181.4,16.3,-103.51],64);
 if(shot==="crossing")return wardView(shot,[-185,19.7,-103.54],[-174.8,18.1,-103.54],68);
 throw Error("Unknown junction bridge camera "+shot);
};
const junctionReservoirApron=joinedWalk&&opt.has("junction-reservoir-apron")?buildJunctionReservoirApron(base):null;
if(junctionReservoirApron)window.junctionReservoirApronReview=(shot,enabled)=>{
 junctionReservoirApron.toggle(enabled);
 if(shot==="south-service-way")return wardView(shot,[-216,3.5,-73],[-205,.4,-96],62);
 if(shot==="west-apron")return wardView(shot,[-236,2.1,-83],[-218,.6,-94],64);
 if(shot==="reservoir-overlook")return wardView(shot,[-227,18,-80],[-207,1,-99],54);
 throw Error("Unknown junction apron study camera "+shot);
};
const junctionRoofWeatherdeck=joinedWalk&&opt.has("junction-roof-weatherdeck")?buildJunctionRoofWeatherdeck(base):null;
if(junctionRoofWeatherdeck)window.junctionRoofWeatherdeckReview=(shot,enabled)=>{
 junctionRoofWeatherdeck.toggle(enabled);
 if(shot==="bridge-landing")return wardView(shot,[-188.4,19.58,-103.8],[-208,18.10,-104],69);
 if(shot==="roof-eye-height")return wardView(shot,[-212.7,19.72,-97.8],[-198.7,18.30,-107.6],65);
 if(shot==="roof-dovetail")return wardView(shot,[-188,26.4,-88.6],[-204.0,18,-103],59);
 throw Error("Unknown Junction weatherdeck study camera "+shot);
};
const westReservoirFootslopes=joinedWalk&&westRidgeHorizon&&opt.has("west-reservoir-footslopes")?buildWestReservoirFootslopes(scene,base):null;
if(westReservoirFootslopes)window.westReservoirFootslopesReview=(shot,enabled)=>{
 westReservoirFootslopes.toggle(enabled);
 if(shot==="tower-outer-valley")return wardView(shot,[-160,25,-87],[-246,-.2,-106],59);
 if(shot==="reservoir-balcony")return wardView(shot,[-202,23,-114],[-249,.4,-115],63);
 if(shot==="walk-outside-tank")return wardView(shot,[-226,2.1,-86],[-251,1,-105],65);
 throw Error("Unknown West reservoir footslopes study camera "+shot);
};
const northRidgeLithology=joinedWalk&&northCourseSawtooth&&opt.has("north-ridge-lithology")?buildNorthRidgeLithology(scene):null;
if(northRidgeLithology)window.northRidgeLithologyReview=(shot,enabled)=>{
 northRidgeLithology.toggle(enabled);
 if(shot==="outer-oval-face")return wardView(shot,[-132,2.11,-223],[-135.0,13.6,-294.0],62);
 if(shot==="north-ridge-wide")return wardView(shot,[-107,18,-168.5],[-138,19.6,-272.5],67);
 if(shot==="pass-east-side")return wardView(shot,[-64,11.0,-220],[-78.4,24.7,-284.6],61);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const westReservoirRavine=joinedWalk&&westRidgeHorizon&&opt.has("west-reservoir-ravine")?buildWestReservoirRavine(scene,base):null;
if(westReservoirRavine)window.westReservoirRavineReview=(shot,enabled)=>{
 westReservoirRavine.toggle(enabled);
 if(shot==="west-forested-slope")return wardView(shot,[-231,11.5,-74],[-264,11,-111],64);
 if(shot==="tank-and-scarp")return wardView(shot,[-184,22,-72],[-233,11,-101],68);
 if(shot==="rim-through-branches")return wardView(shot,[-235,6.4,-124],[-267,10,-135],61);
 throw Error("Unknown West reservoir ravine study camera "+shot);
};
const westJunctionCatchment=joinedWalk&&opt.has("west-junction-catchment")?buildWestJunctionCatchment(base):null;
if(westJunctionCatchment)window.westJunctionCatchmentReview=(shot,enabled)=>{
 westJunctionCatchment.toggle(enabled);
 if(shot==="arrival-view")return wardView(shot,[-91.5,1.7,-87.8],[-139,2.2,-100],59);
 if(shot==="ground-to-reservoir")return wardView(shot,[-151.2,2.8,-79.3],[-205,3,-103],66);
 if(shot==="outer-catchment")return wardView(shot,[-153,24,-76],[-198,0,-120],69);
 throw Error("Unknown West Junction catchment study camera "+shot);
};
const junctionLiftHeadhouse=joinedWalk&&opt.has("junction-lift-headhouse")?buildJunctionLiftHeadhouse(scene,base):null;
if(junctionLiftHeadhouse)window.junctionLiftHeadhouseReview=(shot,enabled)=>{
 junctionLiftHeadhouse.toggle(enabled);
 if(shot==="approach-below-lift")return wardView(shot,[-146,4,-84],[-157,14,-102],66);
 if(shot==="lift-skyline")return wardView(shot,[-143.2,20.7,-83],[-160.9,19.4,-103.6],62);
 if(shot==="reservoir-to-lift")return wardView(shot,[-186,19.6,-102.1],[-157,20.3,-102.6],60);
 throw Error("Unknown West Junction catchment study camera "+shot);
};
const junctionDeckBearings=joinedWalk&&opt.has("junction-deck-bearings")?buildJunctionDeckBearings(scene,base):null;
if(junctionDeckBearings)window.junctionDeckBearingsReview=(shot,enabled)=>{
 junctionDeckBearings.toggle(enabled);
 if(shot==="deck-from-bridge")return wardView(shot,[-172.4,19.59,-103.6],[-163.2,18.27,-102.3],70);
 if(shot==="deck-from-yard")return wardView(shot,[-153,3.5,-87],[-164,15.7,-102],66);
 if(shot==="deck-bearings-close")return wardView(shot,[-173,13.36,-97.1],[-164,16.82,-103.9],63);
 throw Error("Unknown West Junction catchment study camera "+shot);
};
if(joinedWalk&&opt.has("junction-crosslight")){
 junctionCrosslight=buildJunctionCrosslight(scene,sun,renderer);
 junctionCrosslight.toggle(!opt.has("junction-crosslight-proof"));
 window.junctionCrosslightReview=(shot,enabled)=>{
  junctionCrosslight.toggle(enabled);
  if(shot==="arrival")return wardView(shot,[-93.7,1.9,-83.4],[-151.6,8.0,-101.8],62);
  if(shot==="from-the-bridge")return wardView(shot,[-172.6,19.6,-102.4],[-198,9.7,-110],68);
  if(shot==="tank-and-meadow")return wardView(shot,[-183,23.0,-78.8],[-197.5,7,-106],68);
  throw Error("Unknown West Junction crosslight camera "+shot);
 };
}
const westJunctionSedges=joinedWalk&&opt.has("west-junction-sedges")?buildWestJunctionSedges(scene,base):null;
if(westJunctionSedges)window.westJunctionSedgesReview=(shot,enabled)=>{
 westJunctionSedges.toggle(enabled);
 if(shot==="low-swale")return wardView(shot,[-188,1.66,-76],[-207,4.23,-99],63);
 if(shot==="reservoir-shoulder")return wardView(shot,[-171,2.8,-77],[-197,3.4,-101],64);
 if(shot==="two-swale-view")return wardView(shot,[-157,17,-86],[-200,1.3,-105],68);
 throw Error("Unknown West Junction catchment study camera "+shot);
};
const shardbreakSpillAprons=joinedWalk&&cliffCistern&&opt.has("shardbreak-spill-aprons")?buildShardbreakSpillAprons(scene):null;
if(shardbreakSpillAprons)window.shardbreakSpillApronsReview=(shot,enabled)=>{
 shardbreakSpillAprons.toggle(enabled);
 if(shot==="cistern-road")return wardView(shot,[60,2.5,-3], [104,16,-6],67);
 if(shot==="south-fall-apron")return wardView(shot,[69,4.3,-21], [106,7,-36.2],61);
 if(shot==="cliff-overview")return wardView(shot,[60,16,-23], [109,16,-10],62);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const braidedWeirChannel=joinedWalk&&eastWaterArch&&opt.has("braided-weir-channel")?buildBraidedWeirChannel(scene):null;
if(braidedWeirChannel)window.braidedWeirChannelReview=(shot,enabled)=>{
 braidedWeirChannel.toggle(enabled);
 if(shot==="arch-road-throat")return wardView(shot,[36.5,2,2],[68,7.5,2.7],63);
 if(shot==="whole-weir")return wardView(shot,[35,17.7,-30],[70,10.1,-2.7],63);
 if(shot==="water-course")return wardView(shot,[64.0,15.5,-23],[64.2,10.7,13.1],62);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const shardbreakEscarpmentRelief=joinedWalk&&cliffCistern&&opt.has("shardbreak-escarpment-relief")?buildShardbreakEscarpmentRelief(scene):null;
if(shardbreakEscarpmentRelief)window.shardbreakEscarpmentReliefReview=(shot,enabled)=>{
 shardbreakEscarpmentRelief.toggle(enabled);
 if(shot==="portal-face")return wardView(shot,[67.8,3.0,1.6],[105.7,14.6,1.5],66);
 if(shot==="galleries-wide")return wardView(shot,[51.1,20.0,-27.9],[116,26,-7.2],64);
 if(shot==="south-cut")return wardView(shot,[88.7,11.1,24.8],[107.3,14,28.6],65);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const shardbreakRunnelPlants=joinedWalk&&cliffCistern&&opt.has("shardbreak-runnel-plants")?buildShardbreakRunnelPlants(scene):null;
if(shardbreakRunnelPlants)window.shardbreakRunnelPlantsReview=(shot,enabled)=>{
 shardbreakRunnelPlants.toggle(enabled);
 if(shot==="wet-stone-foot")return wardView(shot,[89.6,3.95,-25.3],[107.3,9.8,-39.0],68);
 if(shot==="planted-cistern")return wardView(shot,[61.2,14.5,-23.4],[108,14.2,-12.4],61);
 if(shot==="south-water-pocket")return wardView(shot,[87.7,12.4,29.6],[109,17,24.2],63);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const northernRidgeFirSprays=joinedWalk&&northCourseSawtooth&&opt.has("northern-ridge-fir-sprays")?buildNorthernRidgeFirSprays(scene):null;
if(northernRidgeFirSprays)window.northernRidgeFirSpraysReview=(shot,enabled)=>{
 northernRidgeFirSprays.toggle(enabled);
 if(shot==="lower-fir-edge")return wardView(shot,[-129.8,9.8,-233.6],[-133.8,17.3,-276.4],64);
 if(shot==="saddle-wide")return wardView(shot,[-109,19.7,-180],[-119,22,-274],67);
 if(shot==="east-firs")return wardView(shot,[-75,17,-250],[-92.3,28,-286.8],61);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const northernCoppiceBands=joinedWalk&&northCourseSawtooth&&opt.has("northern-coppice-bands")?buildNorthernCoppiceBands(scene,base):null;
if(northernCoppiceBands)window.northernCoppiceBandsReview=(shot,enabled)=>{
 northernCoppiceBands.toggle(enabled);
 if(shot==="north-foot")return wardView(shot,[-139.7,3.8,-229.1],[-132.8,13.5,-277.2],65);
 if(shot==="coppice-saddle")return wardView(shot,[-108,19.3,-190.1],[-122.1,17,-278.9],67);
 if(shot==="weathered-bank")return wardView(shot,[-62,18.9,-230],[-92.2,25.1,-279.6],64);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const northernOvalOverlooks=joinedWalk&&northCourseSawtooth&&opt.has("northern-oval-overlooks")?buildNorthernOvalOverlooks(scene,base):null;
if(northernOvalOverlooks)window.northernOvalOverlooksReview=(shot,enabled)=>{
 northernOvalOverlooks.toggle(enabled);
 if(shot==="west-overlook")return wardView(shot,[-146.5,2.45,-225.7],[-134.5,2.52,-252],65);
 if(shot==="east-overlook")return wardView(shot,[-80.6,2.35,-228.2],[-72.5,4.9,-252.6],63);
 if(shot==="whole-oval-bank")return wardView(shot,[-105,11.1,-185.3],[-102,6.1,-254],66);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const eastRoadLaminatedStone=joinedWalk&&eastProof&&opt.has("east-road-laminated-stone")?buildEastRoadLaminatedStone(scene):null;
if(eastRoadLaminatedStone)window.eastRoadLaminatedStoneReview=(shot,enabled)=>{
 eastRoadLaminatedStone.toggle(enabled);
 if(shot==="east-way-arrival")return wardView(shot,[17,2.5,2.0],[50,4.1,-5.5],67);
 if(shot==="weir-side-stones")return wardView(shot,[43.7,2.20,-7.2],[66.4,6.2,-10.8],65);
 if(shot==="river-verge-wide")return wardView(shot,[29.8,12.7,-23.6],[61.6,4.1,0.9],68);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const eastFurnaceServiceCourts=joinedWalk&&eastProof&&opt.has("east-furnace-service-courts")?buildEastFurnaceServiceCourts(scene):null;
if(eastFurnaceServiceCourts)window.eastFurnaceServiceCourtsReview=(shot,enabled)=>{
 eastFurnaceServiceCourts.toggle(enabled);
 if(shot==="west-yard-arrival")return wardView(shot,[36.8,3.0,-13.0],[46.7,3.4,-23.9],64);
 if(shot==="east-forge-court")return wardView(shot,[44.2,3.3,16.5],[53.3,3.6,24.1],61);
 if(shot==="civic-works-wide")return wardView(shot,[29.8,12.7,-23.6],[61.6,4.1,0.9],68);
 throw Error("Unknown northern ridge lithology camera "+shot);
};
const parkPropagationBeds=joinedWalk&&parkConservatory&&opt.has("park-propagation-beds")?buildParkPropagationBeds(scene,base):null;
if(parkPropagationBeds)window.parkPropagationBedsReview=(shot,enabled)=>{
 parkPropagationBeds.toggle(enabled);
 if(shot==="nursery-front")return wardView(shot,[-118.2,2.3,113.6],[-128.5,2.1,102.7],65);
 if(shot==="working-benches")return wardView(shot,[-128.6,1.97,111.6],[-128.7,1.84,100.6],66);
 if(shot==="orchard-overview")return wardView(shot,[-111.1,12.9,121.3],[-127,2.3,102.1],61);
 throw Error("Unknown Park propagation camera "+shot);
};
const parkNurseryGardenRows=joinedWalk&&parkConservatory&&opt.has("park-nursery-garden-rows")?buildParkNurseryGardenRows(scene,base,floorY):null;
if(parkNurseryGardenRows)window.parkNurseryGardenRowsReview=(shot,enabled)=>{
 parkNurseryGardenRows.toggle(enabled);
 if(shot==="garden-shallow-angle")return wardView(shot,[-107.6,2.55,114.8],[-123.6,1.6,103.6],66);
 if(shot==="garden-row-walk")return wardView(shot,[-117.45,2.21,110.5],[-121.5,1.4,98.2],67);
 if(shot==="nursery-wide")return wardView(shot,[-111.1,13.5,121.3],[-122,2.03,101.3],68);
 throw Error("Unknown Park nursery camera "+shot);
};
const parkFallowMeadow=joinedWalk&&parkConservatory&&opt.has("park-fallow-meadow")?buildParkFallowMeadow(scene,base,floorY):null;
if(parkFallowMeadow)window.parkFallowMeadowReview=(shot,enabled)=>{
 parkFallowMeadow.toggle(enabled);
 if(shot=="outer-path")return wardView(shot,[-127.4, 2.34, 112.8],[-145.2, 1.28, 104.02],62);
 if(shot=="fallow-eye-height")return wardView(shot,[-157.1, 2.11, 112.7],[-145.77, 1.29, 100.53],60);
 if(shot=="three-meanders")return wardView(shot,[-140.9, 15.8, 121.05],[-137.7, 1.87, 97.6],62);
 throw Error("Unknown Park fallow meadow camera "+shot);
};
const parkConservatoryWorkingFloor=joinedWalk&&parkConservatory&&opt.has("park-conservatory-working-floor")?buildParkConservatoryWorkingFloor(scene,base,floorY):null;
if(parkConservatoryWorkingFloor)window.parkConservatoryWorkingFloorReview=(shot,enabled)=>{
 parkConservatoryWorkingFloor.toggle(enabled);
 if(shot=="long-aisle")return wardView(shot,[-128.6, 1.83, 108.92],[-128.45, 1.41, 99.0],67);
 if(shot=="bench-bay")return wardView(shot,[-129.49, 1.93, 105.8],[-131.42, 1.08, 99.9],65);
 if(shot=="apron-and-threshold")return wardView(shot,[-123.19, 3.24, 111.68],[-128.8, 1.18, 102.11],63);
 throw Error("Unknown Park working-floor camera "+shot);
};
const rangeMeadowIslands=joinedWalk&&opt.has("range-meadow-islands")?buildRangeMeadowIslands(scene,base):null;
if(rangeMeadowIslands)window.rangeMeadowIslandsReview=(shot,enabled)=>{
 rangeMeadowIslands.toggle(enabled);
 if(shot=="path-through-islands")return wardView(shot,[-39.4, 1.72, 107.5],[-51.1, 1.08, 110.35],66);
 if(shot=="western-seat")return wardView(shot,[-68.5, 1.72, 118.6],[-62.8, 1.04, 112.2],69);
 if(shot=="three-island-reveal")return wardView(shot,[-79.3, 18.2, 108.2],[-52.1, 1.36, 118.2],61);
 throw Error("Unknown range-meadow-islands camera "+shot);
};
const rangeBermErosion=joinedWalk&&opt.has("range-berm")&&opt.has("range-berm-erosion")?buildRangeBermErosion(scene,base):null;
if(rangeBermErosion)window.rangeBermErosionReview=(shot,enabled)=>{
 rangeBermErosion.toggle(enabled);
 if(shot=="berm-approach")return wardView(shot,[-52.5, 1.72, 146.4],[-61.4, 3.12, 160.8],67);
 if(shot=="ridge-at-road-height")return wardView(shot,[-44.6, 2.33, 121.12],[-46.4, 3.84, 158.85],64);
 if(shot=="ridge-and-yard")return wardView(shot,[-75, 24.54, 107.12],[-43, 5.4, 163.18],63);
 throw Error("Unknown range-berm-erosion camera "+shot);
};
const rangeGardenSeats=joinedWalk&&opt.has("range-garden-seats")?buildRangeGardenSeats(scene,base):null;
if(rangeGardenSeats)window.rangeGardenSeatsReview=(shot,enabled)=>{
 rangeGardenSeats.toggle(enabled);
 if(shot=="east-walking-seat")return wardView(shot,[-42.64, 1.66, 108.53],[-45.0, 0.71, 106.0],62);
 if(shot=="central-walking-seat")return wardView(shot,[-56.72, 1.69, 114.61],[-58, 0.86, 111.99],66);
 if(shot=="west-walking-seat")return wardView(shot,[-68.07, 1.67, 117.6],[-69.96, 0.75, 115],67);
 throw Error("Unknown range-garden-seats camera "+shot);
};
const rangeTrialObserverGallery=joinedWalk&&opt.has("range-trial-observer-gallery")?buildRangeTrialObserverGallery(scene,base,floorY):null;
if(rangeTrialObserverGallery)window.rangeTrialObserverGalleryReview=(shot,enabled)=>{
 rangeTrialObserverGallery.toggle(enabled);
 if(shot=="practice-lane-reveal")return wardView(shot,[-24.21, 2.18, 211.4],[-2.4, 2.8, 218.8],66);
 if(shot=="looking-down-the-gallery")return wardView(shot,[-14.42, 2.13, 200.13],[-2.94, 2.63, 214.72],62);
 if(shot=="whole-yard-and-gallery")return wardView(shot,[-29.6, 18.3, 188.04],[-12.1, 3.9, 216.2],66);
 throw Error("Unknown range-trial-observer-gallery camera "+shot);
};
const rangeTrialRails=joinedWalk&&opt.has("range-trial-rails")?buildRangeTrialRails(scene,base):null;
if(rangeTrialRails)window.rangeTrialRailsReview=(shot,enabled)=>{
 rangeTrialRails.toggle(enabled);
 if(shot=="west-trial-rail")return wardView(shot,[-85.37, 2.02, 216.2],[-91.24, 1.01, 220.72],68);
 if(shot=="southern-openings")return wardView(shot,[-61.32, 2.62, 226.52],[-56.15, 1.33, 233.71],69);
 if(shot=="yard-bounds")return wardView(shot,[-41.95, 15.63, 204.42],[-60.43, 1.89, 231.12],64);
 throw Error("Unknown range-trial-rails camera "+shot);
};
const civicCanopyCourts=joinedWalk&&opt.has("civic-canopy-courts")?buildCivicCanopyCourts(scene,base,floorY):null;
if(civicCanopyCourts)window.civicCanopyCourtsReview=(shot,enabled)=>{
 civicCanopyCourts.toggle(enabled);
 if(shot=="civic-shelter-approach")return wardView(shot,[-53.25, 2.2, 1.8],[-34.14, 3.9, -0.5],69);
 if(shot=="shelter-edge")return wardView(shot,[-45.26, 2.03, 7.82],[-35.38, 3.5, 11.91],65);
 if(shot=="civic-overlook")return wardView(shot,[-57.9, 16.8, 17.2],[-31.9, 2.5, -0.62],66);
 throw Error("Unknown civic-canopy-courts camera "+shot);
};
const marketWorkingWindows=joinedWalk&&opt.has("market-working-windows")?buildMarketWorkingWindows(scene,base):null;
if(marketWorkingWindows)window.marketWorkingWindowsReview=(shot,enabled)=>{
 marketWorkingWindows.toggle(enabled);
 if(shot=="on-the-facing-street")return wardView(shot,[-72.8, 1.83, 0.2],[-59.2, 2.0, -5.2],64);
 if(shot=="tinker-rook-at-eye-height")return wardView(shot,[-65.4, 1.74, -2.45],[-66.2, 1.72, -6.02],62);
 if(shot=="paired-shop-window-shadows")return wardView(shot,[-61.4, 2.25, -0.45],[-65.9, 1.65, 5.62],66);
 throw Error("Unknown market-working-windows camera "+shot);
};
const civicBeaconCistern=joinedWalk&&opt.has("civic-beacon-cistern")?buildCivicBeaconCistern(scene,base):null;
if(civicBeaconCistern)window.civicBeaconCisternReview=(shot,enabled)=>{
 civicBeaconCistern.toggle(enabled);
 if(shot=="main-street-approach")return wardView(shot,[-48.65, 2.3, 0.5],[-33.75, 2.56, 0.18],59);
 if(shot=="cistern-at-walk-height")return wardView(shot,[-39.5, 1.86, 3.2],[-33.93, 1.72, 0.33],64);
 if(shot=="plinth-from-the-north")return wardView(shot,[-38.67, 4.2, -6.2],[-33.95, 1.71, 0.35],59);
 throw Error("Unknown civic-beacon-cistern camera "+shot);
};
const civicCourtPlanes=joinedWalk&&opt.has("civic-court-planes")?buildCivicCourtPlanes(scene,base,floorY):null;
let civicMaturePlanes=null;
if(civicCourtPlanes&&opt.has("civic-mature-planes")){
 civicCourtPlanes.toggle(false);
 civicMaturePlanes=buildCivicCourtPlanes(scene,base,floorY,{mature:true});
 window.civicMaturePlanesReview=(t,active)=>{
  civicCourtPlanes.toggle(!active);civicMaturePlanes.toggle(active);
  const before=civicCourtPlanes.receipt,after=civicMaturePlanes.receipt;
  if(JSON.stringify(before.centres)!==JSON.stringify(after.centres))throw Error("Civic planters moved");
  const frame=window.westCivicWatercourseReview(t);
  return {...frame,before,after};
 };
}

if(civicCourtPlanes)window.civicCourtPlanesReview=(shot,enabled)=>{
 civicCourtPlanes.toggle(enabled);
 if(shot=="forecourt-reveal")return wardView(shot,[-62.68, 2.05, 0.79],[-34.15, 5.21, 0.43],67);
 if(shot=="looking-back-between-courts")return wardView(shot,[-37.93, 4.12, 0.28],[-54.05, 3.4, 0.38],74);
 if(shot=="planes-and-plinth")return wardView(shot,[-53.9, 11.5, 12.19],[-34.77, 2.79, -0.06],65);
 throw Error("Unknown civic-court-planes camera "+shot);
};
const civicCloudCeiling=joinedWalk&&opt.has("civic-cloud-ceiling")?buildCivicCloudCeiling(scene):null;
if(civicCloudCeiling)window.civicCloudCeilingReview=(shot,enabled)=>{
 civicCloudCeiling.toggle(enabled);
 if(shot=="civic-clouds-above-roofs")return wardView(shot,[-56.8, 13.28, 12.42],[-28.3, 14.5, -0.9],64);
 if(shot=="main-street-and-skyline")return wardView(shot,[-76.45, 2.03, 0.35],[-33.8, 9.2, 0.09],64);
 throw Error("Unknown civic-cloud-ceiling camera "+shot);
};
const civicGatehouseLanternRoofs=joinedWalk&&opt.has("civic-gatehouse-lantern-roofs")?buildCivicGatehouseLanternRoofs(scene,base):null;
if(civicGatehouseLanternRoofs)window.civicGatehouseLanternRoofsReview=(shot,enabled)=>{
 civicGatehouseLanternRoofs.toggle(enabled);
 if(shot=="square-tower-silhouette")return wardView(shot,[-46.8, 2.05, 1.9],[-13, 10.1, 0.32],68);
 if(shot=="roofline-from-merchant-court")return wardView(shot,[-30.6, 5.4, 11.26],[-12.48, 10.48, 3.8],66);
 if(shot=="paired-towers-overlook")return wardView(shot,[-42.5, 15.9, 20.4],[-9.03, 9.31, -0.7],64);
 throw Error("Unknown civic-gatehouse-lantern-roofs camera "+shot);
};
const civicMeridianInlay=joinedWalk&&civicSquare&&opt.has("civic-meridian-inlay")?buildCivicMeridianInlay(scene):null;
if(civicMeridianInlay)window.civicMeridianInlayReview=(shot,enabled)=>{
 civicMeridianInlay.toggle(enabled);
 if(shot=="open-square-from-main-street")return wardView(shot,[-54.8,2.05,0.18],[-33.8,3.5,0],65);
 if(shot=="water-and-circle-at-eye-level")return wardView(shot,[-42.55,2.05,3.17],[-33.95,0.82,0],64);
 if(shot=="plaza-form-overlook")return wardView(shot,[-49.5,16.9,12.4],[-33.66,2.1,0.03],65);
 throw Error("Unknown civic-meridian-inlay camera "+shot);
};
const eastValleyTerraceOrchards=joinedWalk&&eastProof&&marketBasin&&opt.has("east-valley-terrace-orchards")?buildEastValleyTerraceOrchards(scene):null;
if(eastValleyTerraceOrchards)window.eastValleyTerraceOrchardsReview=(shot,enabled)=>{
 eastValleyTerraceOrchards.toggle(enabled);
 if(shot=="whole-valley-from-civic-gate")return wardView(shot,[-41.8,22.7,-17.7],[97,20,-8],63);
 if(shot=="waterworks-and-east-flank")return wardView(shot,[14,9.1,4.0],[88,14.2,24],68);
 if(shot=="north-terrace-and-aqueduct")return wardView(shot,[42,3.38,-12.4],[85,8.15,-27.9],59);
 throw Error("Unknown East orchard camera "+shot);
};
const watercourtBankGardens=joinedWalk&&workingWatercourt&&opt.has("watercourt-bank-gardens")?buildWatercourtBankGardens(scene):null;
if(watercourtBankGardens)window.watercourtBankGardensReview=(shot,enabled)=>{
 watercourtBankGardens.toggle(enabled);
 if(shot=="canal-from-pump-bridge")return wardView(shot,[-38.15,2.08,35.25],[-40.15,.07,43.8],65);
 if(shot=="workyard-runoff-overlook")return wardView(shot,[-35.4,6.35,49.1],[-39.85,.24,40],62);
 if(shot=="southern-bank-by-original-bridge")return wardView(shot,[-37.76,2.12,52.03],[-40.16,.05,46.5],64);
 throw Error("Unknown Watercourt bank garden camera "+shot);
};
const shardbreakCrestAndSaddle=joinedWalk&&cliffCistern&&opt.has("shardbreak-crest-and-saddle")?buildShardbreakCrestAndSaddle(scene):null;
if(shardbreakCrestAndSaddle)window.shardbreakCrestAndSaddleReview=(shot,enabled)=>{
 shardbreakCrestAndSaddle.toggle(enabled);
 if(shot=="city-and-the-crest")return wardView(shot,[-42.5,16.5,9.3],[99,28.9,-.5],54);
 if(shot=="east-gate-looking-to-shardbreak")return wardView(shot,[7.1,2.07,1.62],[98.55,31.1,-2.4],62);
 if(shot=="from-the-valley-foot")return wardView(shot,[49.85,2.95,-9.25],[104.6,41,13.25],66);
 throw Error("Unknown Shardbreak crest camera "+shot);
};
const basinWideWeatherSky=joinedWalk&&opt.has("basin-wide-weather-sky")?buildBasinWideWeatherSky(scene):null;
if(basinWideWeatherSky)window.basinWideWeatherSkyReview=(shot,enabled)=>{
 basinWideWeatherSky.toggle(enabled);
 if(shot=="beacon-and-skyline")return wardView(shot,[-46.2,2.15,2.2],[-31.3,10.1,.41],64);
 if(shot=="sky-from-main-street")return wardView(shot,[-65.2,2.09,.4],[-34.1,6.4,-.23],61);
 if(shot=="wide-zone-view")return wardView(shot,[-41.8,22.7,-17.7],[97,20,-8],63);
 throw Error("Unknown Basin weather camera "+shot);
};
const watercourtKeepersCeramics=joinedWalk&&workingWatercourt&&opt.has("watercourt-keepers-ceramics")?buildWatercourtKeepersCeramics(scene):null;
if(watercourtKeepersCeramics)window.watercourtKeepersCeramicsReview=(shot,enabled)=>{
 watercourtKeepersCeramics.toggle(enabled);
 if(shot=="both-panels-on-the-fountain-wall")return wardView(shot,[-36.75,2.05,41.7],[-42.4,2.41,41.78],67);
 if(shot=="walkway-to-the-fountain")return wardView(shot,[-37.45,2.08,36.54],[-41.81,2.31,42.9],64);
 if(shot=="south-mural-near-the-wall")return wardView(shot,[-38.46,2.02,44.55],[-42.35,2.8,45.65],59);
 throw Error("Unknown Watercourt ceramic camera "+shot);
};
const watercourtQuays=watercourtKeepersCeramics&&opt.has("watercourt-covered-quays")?buildWatercourtCoveredQuays(scene):null;
if(watercourtQuays)window.watercourtQuaysReview=(shot,on=true)=>{
 watercourtQuays.toggle(on);
 const pts={crossing:[[-37.22,1.92,34.01],[-42.12,2.67,41.4],64],
  street:[[-36.75,1.98,41.70],[-42.3,2.72,41.7],67],
  south:[[-36.99,1.94,50.48],[-42.12,2.58,43.42],64],
  whole:[[-35.87,7.26,44.43],[-42.4,2.02,38.64],65]};
 const p=pts[shot];if(!p)throw Error('Unknown Watercourt quay camera');
 return {...wardView(shot,p[0],p[1],p[2]),quays:watercourtQuays.receipt,originalRoutes:joinedProof?.totalSamples,missingRoutes:joinedProof?.missing};
};
const rangeQuayWoodedAvenue=watercourtQuays&&rangeSouthEscarpment&&opt.has('range-quay-wooded-avenue')?
 buildRangeQuayWoodedAvenue(scene,base,floorY):null;
if(rangeQuayWoodedAvenue)window.rangeQuayAvenueReview=(shot,on=true)=>{
 rangeQuayWoodedAvenue.toggle(on);rangeSouthEscarpment.root.visible=on;
 const pts={
  route:[[-37.22,1.92,34.01],[-36.0,2.25,61.00],60],
  threshold:[[-35.9,1.81,57.35],[-36.1,4.82,111],65],
  landing:[[-36.5,1.97,70.14],[-45.3,4.05,111],64],
  basin:[[-47.2,9.90,102.17],[-29.4,11,220],62]};
 const p=pts[shot];if(!p)throw Error('Unknown wooded avenue camera');
 return {...wardView(shot,p[0],p[1],p[2]),avenue:rangeQuayWoodedAvenue.receipt,
 ridge:rangeSouthEscarpment.receipt,originalRoutes:joinedProof?.totalSamples,missingRoutes:joinedProof?.missing};
};
const watercourtQuayStone=rangeQuayWoodedAvenue&&opt.has('watercourt-quay-stone')?paintWatercourtQuayStone(scene,floorY):null;
if(watercourtQuayStone)window.watercourtQuayStoneReview=(seat,on)=>{
 watercourtQuayStone.toggle(on);
 return {...window.watercourtQuaysReview(seat,true),stone:watercourtQuayStone.receipt};
};
const civicArmillaryBeacon=joinedWalk&&marketBasin&&opt.has("civic-armillary-beacon")?buildCivicArmillaryBeacon(scene,base):null;
const civicBeaconStonework=civicArmillaryBeacon&&opt.has("civic-beacon-stonework")?shadeCivicBeaconStonework(base,civicArmillaryBeacon):null;
if(civicBeaconStonework)window.civicBeaconStoneworkReview=(shot,on)=>{
 civicArmillaryBeacon.toggle(on);civicBeaconStonework.toggle(on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const positions={
  street:[[-75.20,1.80,.42],[-35.2,7.5,.2]],court:[[-43.61,2.98,6.79],[-34,7.8,0]],
  crown:[[-62.13,10.70,-9.92],[-34,21.81,.2]],departure:[[-24.4,1.81,.17],[-34.2,8.64,.2]]
 };
 const f=positions[shot];if(!f)throw Error("Unknown Civic Beacon chapter "+shot);
 return {...wardView(shot,f[0],f[1],64),beacon:civicBeaconStonework.receipt,armillary:civicArmillaryBeacon.receipt};
};
if(civicArmillaryBeacon)window.civicArmillaryBeaconReview=(shot,enabled)=>{
 civicArmillaryBeacon.toggle(enabled);
 if(shot=="beacon-from-civic-gate")return wardView(shot,[-52.68,11.85,4.47],[-34.09,21.35,.08],50);
 if(shot=="eye-level-from-market")return wardView(shot,[-57.32,2.05,.66],[-34.3,12.43,.11],66);
 if(shot=="oblique-crown-and-roofs")return wardView(shot,[-44.45,16.44,-16.11],[-33.83,22.15,.65],50);
 throw Error("Unknown armillary beacon camera "+shot);
};
const westCivicWatercourse=joinedWalk&&pumpWorkroom&&opt.has("west-civic-watercourse-review")?planWestCivicWatercourse(floorY,{fromWestGate:opt.has("civic-west-gate-prologue")}):null;
if(westCivicWatercourse)window.westCivicWatercourseReview=value=>{
 const t=Number(value);
 if(!Number.isFinite(t)||t<0||t>1)throw Error("Watercourse progress must be in [0,1]");
 const step=Math.round(t*(westCivicWatercourse.states.length-1)),phase=step*.025;
 workingWatercourt.setTime(phase);
 wardAwningWind?.time(phase);civicRooflineSwifts?.time(phase);
 const wheel=scene.getObjectByName("Turning cast-bronze pump flywheel");
 if(wheel)wheel.rotation.x=phase*1.55;
 const {eye,aim,fov}=westCivicWatercourse.camera(step);
 return wardView("Main Street to Pump House continuous review",eye,aim,fov);
};
const stableFieldCommons=joinedWalk&&stableYard&&opt.has("stable-field-commons")?await buildStableFieldCommons(scene,base,floorY):null;
if(stableFieldCommons)window.stableFieldCommonsReview=(shot,enabled)=>{
 stableFieldCommons.toggle(enabled);
 if(shot=="north-gate-to-pasture")return wardView(shot,[-34.02,8.1,-83.45],[-37.07,2.88,-65.65],69);
 if(shot=="watering-yard-from-hoof-track")return wardView(shot,[-44.29,1.9,-75.6],[-46.37,1.09,-69.85],64);
 if(shot=="forage-shed-from-stable-lane")return wardView(shot,[-29.91,2.12,-69.35],[-25.1,1.9,-73.95],64);
 throw Error("Unknown stable field commons camera "+shot);
};
const stablePaddockGroundcloth=joinedWalk&&stableYard&&opt.has("stable-paddock-groundcloth")?buildStablePaddockGroundcloth(scene,base):null;
if(stablePaddockGroundcloth)window.stablePaddockGroundclothReview=(shot,enabled)=>{
 stablePaddockGroundcloth.toggle(enabled);
 if(shot=="watering-side-of-north-gate")return wardView(shot,[-40.22,2.05,-77.4],[-48.2,.5,-71.45],71);
 if(shot=="forage-field-from-gate")return wardView(shot,[-35.48,2.16,-64.86],[-25.25,2.84,-73.88],63);
 throw Error("Unknown stable field ground camera "+shot);
};
const stableDressedThresholdPiers=joinedWalk&&stablePaddockThreshold&&opt.has("stable-dressed-threshold-piers")?buildStableDressedThresholdPiers(scene,base):null;
if(stableDressedThresholdPiers)window.stableDressedThresholdPiersReview=(shot,enabled)=>{
 stableDressedThresholdPiers.toggle(enabled);
 if(shot=="threshold-from-approach")return wardView(shot,[-36.6,1.98,-78],[-36.19,2.43,-67.83],62);
 if(shot=="western-rail-abutment")return wardView(shot,[-40.25,1.88,-76.42],[-42.6,1.58,-72.04],58);
 if(shot=="pasture-side-return")return wardView(shot,[-32.2,1.9,-69.78],[-36,2.08,-73.25],66);
 throw Error("Unknown North Stable threshold camera "+shot);
};
const roundedVergePlanting=joinedWalk&&stablePaddock&&opt.has("rounded-verge-planting")?buildRoundedVergePlanting(scene,base):null;
if(roundedVergePlanting)window.roundedVergePlantingReview=(shot,enabled)=>{
 roundedVergePlanting.toggle(enabled);
 if(shot=="stable-side")return wardView(shot,[-32.2, 1.9, -69.78],[-36.0, 1.0, -73.25],66);
 if(shot=="forage-side")return wardView(shot,[-31.1, 1.82, -76.3],[-23.03, 1.27, -77.7],59);
 if(shot=="range-roadside")return wardView(shot,[-34.5, 1.88, 69.85],[-32.1, 0.89, 68.05],60);
 if(shot=="west-gate-shoulder")return wardView(shot,[-135.2, 1.87, 1.4],[-136.1, 1.12, -4.88],61);
 throw Error("Unknown planted verge camera "+shot);
};
const harvestTerraces=joinedWalk&&stableYard&&opt.has("harvest-terraces")?buildHarvestTerraces(scene,base,floorY):null;
if(harvestTerraces)window.harvestTerracesReview=(shot,enabled)=>{
 harvestTerraces.toggle(enabled);
 if(shot=="whole-fields")return wardView(shot,[-36, 22, -54],[-43, 0, -110],65);
 if(shot=="west-long")return wardView(shot,[-53, 1.95, -83],[-63, 1, -117],60);
 if(shot=="east-long")return wardView(shot,[-25, 1.95, -85],[-13, 1, -119],60);
 if(shot=="distant-looking-town")return wardView(shot,[-35, 1.94, -107],[-37, 2.2, -63],60);
 throw Error("Unknown Stable harvest camera "+shot);
};
const shardbreakDolomite=joinedWalk&&cliffCistern&&opt.has("shardbreak-dolomite")?buildShardbreakDolomite(scene):null;
if(shardbreakDolomite)window.shardbreakDolomiteReview=(shot,enabled)=>{
 shardbreakDolomite.toggle(enabled);
 if(shot=="city-and-the-crest")return wardView(shot,[-42.5, 16.5, 9.3],[99, 28.9, -0.5],54);
 if(shot=="east-gate-looking-to-shardbreak")return wardView(shot,[7.1, 2.07, 1.62],[98.55, 31.1, -2.4],62);
 if(shot=="from-the-valley-foot")return wardView(shot,[49.85, 2.95, -9.25],[104.6, 41, 13.25],66);
 throw Error("Unknown Shardbreak material camera "+shot);
};
const shardbreakKeepersStairs=joinedWalk&&cliffCistern&&opt.has("shardbreak-keepers-stairs")?buildShardbreakKeepersStairs(scene):null;
if(shardbreakKeepersStairs)window.shardbreakKeepersStairsReview=(shot,enabled)=>{
 shardbreakKeepersStairs.toggle(enabled);
 if(shot=="city-and-the-crest")return wardView(shot,[-42.5, 16.5, 9.3],[99, 28.9, -0.5],54);
 if(shot=="east-gate-looking-to-shardbreak")return wardView(shot,[7.1, 2.07, 1.62],[98.55, 31.1, -2.4],62);
 if(shot=="from-the-valley-foot")return wardView(shot,[49.85, 2.95, -9.25],[104.6, 41, 13.25],66);
 if(shot=="west-keepers-cross")return wardView(shot,[74, 22, -26],[112, 29, -37],62);
 if(shot=="east-keepers-cross")return wardView(shot,[76, 20, 29],[107, 32, 21],62);
 throw Error("Unknown Shardbreak keeper stair camera "+shot);
};
const rangeWindbreakElms=joinedWalk&&opt.has("range-windbreak-elms")?buildRangeWindbreakElms(scene,base,floorY):null;
if(rangeWindbreakElms)window.rangeWindbreakElmsReview=(shot,enabled)=>{
 rangeWindbreakElms.toggle(enabled);
 if(shot=="from-watercourt")return wardView(shot,[-36.22, 1.76, 45.6],[-36.1, 3.2, 68.0],64);
 if(shot=="toward-town")return wardView(shot,[-36.39, 1.79, 73.6],[-36.16, 3.2, 51.8],62);
 if(shot=="range-shoulder")return wardView(shot,[-28.4, 1.84, 65.84],[-20.6, 2.16, 88.6],64);
 if(shot=="range-outlook")return wardView(shot,[-38.8, 12.2, 51.8],[-40.6, 3.2, 105],67);
 throw Error("Unknown Range elm camera "+shot);
};
const stablePastureSightlines=joinedWalk&&stableYard&&opt.has("stable-lane-pasture")&&opt.has("stable-pasture-sightlines")?buildStablePastureSightlines(scene,base,floorY):null;
if(stablePastureSightlines)window.stablePastureSightlinesReview=(shot,enabled)=>{
 stablePastureSightlines.toggle(enabled);
 if(shot=="halfway-looking-in")return wardView(shot,[-36.25, 1.75, -88.9],[-49.0, 2.1, -73.6],63);
 if(shot=="east-field-across-hoof-track")return wardView(shot,[-37.4, 1.75, -100.4],[-20.75, 1.2, -96.5],67);
 if(shot=="pasture-through-gate")return wardView(shot,[-37.0, 1.77, -68.25],[-38.2, 2.33, -93.5],66);
 if(shot=="field-crest-overhead")return wardView(shot,[-36, 15.8, -59],[-37.8, 2, -98],65);
 throw Error("Unknown Stable pasture sightline camera "+shot);
};
const rangeLanternSoffit=joinedWalk&&rangeGateThroat&&opt.has("range-lantern-soffit")?buildRangeLanternSoffit(base):null;
if(rangeLanternSoffit)window.rangeLanternSoffitReview=(shot,enabled)=>{
 rangeLanternSoffit.toggle(enabled);
 if(shot=="under-the-tally-gallery")return wardView(shot,[-36.1, 1.82, 55.3],[-36.87, 6.04, 60.1],66);
 if(shot=="from-range-side")return wardView(shot,[-36.3, 1.82, 64.87],[-34.7, 6.34, 59.89],66);
 if(shot=="through-the-arch")return wardView(shot,[-35.9, 1.8, 51.8],[-36.4, 3.5, 67.6],60);
 throw Error("Unknown range-lantern-soffit camera "+shot);
};
const rangeCoppiceSkyline=joinedWalk&&rangeBerm&&opt.has("range-coppice-skyline")?buildRangeCoppiceSkyline(scene,base):null;
if(rangeCoppiceSkyline)window.rangeCoppiceSkylineReview=(shot,enabled)=>{
 rangeCoppiceSkyline.toggle(enabled);
 if(shot=="range-gate-overlook")return wardView(shot,[-38.8, 12.2, 51.8],[-40.6, 4.2, 151],61);
 if(shot=="path-beyond-gardens")return wardView(shot,[-40.7, 1.86, 93.1],[-50.9, 6.15, 160.3],54);
 if(shot=="ridge-base")return wardView(shot,[-54.9, 1.87, 142.3],[-58.45, 9.1, 161.85],65);
 throw Error("Unknown range-coppice-skyline camera "+shot);
};
const parkPropagationYards=joinedWalk&&parkConservatory&&opt.has("park-propagation-yards")?buildParkPropagationYards(scene,base,floorY):null;
if(parkPropagationYards)window.parkPropagationYardsReview=(shot,enabled)=>{
 parkPropagationYards.toggle(enabled);
 if(shot=="north-court-arrival")return wardView(shot,[-129.4, 1.95, 84.6],[-128.55, 2.4, 96.8],62);
 if(shot=="south-irrigation-court")return wardView(shot,[-119.3, 2.13, 113.3],[-128.8, 1.68, 109.1],65);
 if(shot=="full-propagation-yard")return wardView(shot,[-137.8, 12.1, 88],[-126.4, 1.81, 109.5],66);
 if(shot=="toward-the-orchard")return wardView(shot,[-128.55, 1.91, 107.33],[-128.4, 1.51, 116.3],62);
 throw Error("Unknown park-propagation-yards camera "+shot);
};
const parkRainGlass=joinedWalk&&parkConservatory&&opt.has("park-rain-glass")?buildParkRainGlass(scene,base,floorY):null;
if(parkRainGlass)window.parkRainGlassReview=(shot,enabled)=>{
 parkRainGlass.toggle(enabled);
 if(shot=="full-side-and-roof")return wardView(shot,[-138.55, 3.8, 99.4],[-128.9, 3.52, 102.5],64);
 if(shot=="from-the-orchard")return wardView(shot,[-119.3, 1.91, 111.1],[-128.8, 3.59, 102.8],63);
 if(shot=="inside-working-light")return wardView(shot,[-128.43, 1.84, 94.77],[-128.3, 3.58, 107.4],65);
 if(shot=="glazing-and-landscape")return wardView(shot,[-137.8, 12.1, 88],[-126.4, 2.1, 104.5],64);
 throw Error("Unknown park-rain-glass camera "+shot);
};
const hoverYardEastWorklanes=joinedWalk&&opt.has("hover-yard-east-worklanes")?buildHoverYardEastWorklanes(base):null;
if(hoverYardEastWorklanes)window.hoverYardEastWorklanesReview=(shot,enabled)=>{
 hoverYardEastWorklanes.toggle(enabled);
 if(shot=="arrival-from-park-nursery")return wardView(shot,[-126.55, 1.87, 116.7],[-143.7, 1.91, 138.4],65);
 if(shot=="practice-lane")return wardView(shot,[-112.8, 1.92, 142.2],[-155.85, 1.37, 142.75],60);
 if(shot=="course-and-nursery-overlook")return wardView(shot,[-121.2, 18.1, 106.7],[-147.75, 2.11, 145.2],67);
 if(shot=="painted-ramp-and-edge")return wardView(shot,[-149.7, 1.94, 130.02],[-159.61, 1.64, 132.13],64);
 throw Error("Unknown hover-yard-east-worklanes camera "+shot);
};
const hoverYardSpectatorCourts=joinedWalk&&opt.has("hover-yard-spectator-courts")?buildHoverYardSpectatorCourts(scene,base,floorY):null;
if(hoverYardEastWorklanes&&hoverYardSpectatorCourts&&opt.has("hover-yard-weathered-timber")){
 hoverYardEastWorklanes.selectWeathered(true);
 window.hoverTimberWorklanesReview=(seat,on)=>{
  hoverYardEastWorklanes.selectWeathered(on);
  const poses={approach:[[-130.42,1.82,143.26],[-159.50,2.23,142.86],64],
   farRamps:[[-140.75,2.46,143.55],[-159.4,3.0,142.6],67],
   springBackdrop:[[-84.83,1.722,139.135],[-94.67,2.49,137.93],53],
   ridge:[[-132.63,11.92,159.3],[-159.77,3.05,142.2],72]};
  const r=poses[seat];if(!r)throw Error("Unknown signed riding canvas seat "+seat);
  return {...wardView(seat,r[0],r[1],r[2]),lanes:hoverYardEastWorklanes.receipt,geometryChanged:false};
 };
}

if(hoverYardSpectatorCourts)window.hoverYardSpectatorCourtsReview=(shot,enabled)=>{
 hoverYardSpectatorCourts.toggle(enabled);
 if(shot=="arrival-from-park-nursery")return wardView(shot,[-126.55, 1.87, 116.7],[-143.7, 1.91, 138.4],65);
 if(shot=="practice-lane")return wardView(shot,[-112.8, 1.92, 142.2],[-155.85, 1.37, 142.75],60);
 if(shot=="course-and-nursery-overlook")return wardView(shot,[-121.2, 18.1, 106.7],[-147.75, 2.11, 145.2],67);
 if(shot=="under-registration-canopy")return wardView(shot,[-122.63, 1.89, 115.82],[-130.2, 2.76, 118.3],63);
 throw Error("Unknown hover-yard-spectator-courts camera "+shot);
};
const parkOrchardProcession=joinedWalk&&parkConservatory&&opt.has("park-orchard-procession")?buildParkOrchardProcession(scene,base,floorY):null;
if(parkOrchardProcession)window.parkOrchardProcessionReview=(shot,enabled)=>{
 parkOrchardProcession.toggle(enabled);
 if(shot=="garden-walk-start")return wardView(shot,[-107.9, 1.89, 91.5],[-120.95, 1.65, 85.6],66);
 if(shot=="arrival-at-the-nursery")return wardView(shot,[-123.49, 1.88, 83.98],[-128.8, 2.42, 94.5],64);
 if(shot=="breathing-room-overhead")return wardView(shot,[-111.85, 12.2, 81.6],[-121.83, 1.2, 91.8],63);
 if(shot=="back-to-the-park-road")return wardView(shot,[-129.04, 1.87, 87.9],[-115.4, 1.66, 86.16],64);
 throw Error("Unknown park-orchard-procession camera "+shot);
};
const westJunctionPressureYards=joinedWalk&&opt.has("reservoir-and-sailworks")&&opt.has("west-junction-pressure-yards")?buildWestJunctionPressureYards(scene,base,floorY):null;
if(westJunctionPressureYards)window.westJunctionPressureYardsReview=(shot,enabled)=>{
 westJunctionPressureYards.toggle(enabled);
 if(shot=="bridge-deck-overlook")return wardView(shot,[-174.5, 20.5, -103.5],[-179.8, 1.66, -94.8],68);
 if(shot=="ground-to-pressure-bay")return wardView(shot,[-149.2, 2.4, -90.2],[-177.2, 2.21, -93.4],59);
 if(shot=="tank-and-filter-court")return wardView(shot,[-174.3, 2.25, -122.04],[-180.81, 2.71, -114.58],64);
 if(shot=="lower-bridge-shoulder")return wardView(shot,[-174.9, 2.0, -102.3],[-180.8, 2.62, -93.1],65);
 throw Error("Unknown west-junction-pressure-yards camera "+shot);
};
const westJunctionServiceGround=joinedWalk&&opt.has("reservoir-and-sailworks")&&opt.has("west-junction-service-ground")?buildWestJunctionServiceGround(base):null;
if(westJunctionServiceGround)window.westJunctionServiceGroundReview=(shot,enabled)=>{
 westJunctionServiceGround.toggle(enabled);
 if(shot=="from-lift-gallery")return wardView(shot,[-159.7, 20.1, -103.2],[-184.1, 1.32, -94.7],65);
 if(shot=="from-headhouse-approach")return wardView(shot,[-151.7, 2.29, -90.8],[-184.97, 2.1, -94.22],64);
 if(shot=="from-tank-apron")return wardView(shot,[-200.3, 3.0, -121.2],[-173.6, 1.18, -106.5],63);
 throw Error("Unknown west-junction-service-ground camera "+shot);
};
const westJunctionApproachFabric=westJunctionServiceGround&&opt.has("west-junction-approach-fabric")?buildWestJunctionApproachFabric(base):null;
const westJunctionShelterbelt=westJunctionPressureYards&&opt.has("west-junction-shelterbelt")?buildWestJunctionShelterbelt(scene,base,floorY):null;
const westJunctionWalk=westJunctionShelterbelt&&westJunctionApproachFabric&&opt.has("west-junction-review-walk")?planWestJunctionWalk(floorY):null;
const westJunctionPlayer=westJunctionWalk&&opt.has("west-junction-play")?westJunctionExperience(floorY):null;
const westJunctionCollectors=westJunctionWalk&&opt.has("west-junction-collector-swales")?buildWestJunctionCollectorSwales(scene,base,floorY):null;
const westJunctionClearSedges=westJunctionCollectors?buildWestJunctionCleanSedges(scene,westJunctionPressureYards.receipt.serviceYards):null;
if(westJunctionCollectors&&westJunctionClearSedges)window.westJunctionCollectorReview=(shot,enabled)=>{
 westJunctionCollectors.toggle(enabled);
 westJunctionClearSedges.toggle(enabled);
 if(shot==="ditch-and-lift")return wardView(shot,[-149.67,1.93,-89.14],[-173,2.59,-86.1],65);
 if(shot==="looking-upstream")return wardView(shot,[-161.12,2.06,-86.78],[-177.4,2.10,-82.95],65);
 if(shot==="filter-side")return wardView(shot,[-190.02,2.11,-126.61],[-172.87,2.12,-118.38],66);
 if(shot==="courtyard-clean")return wardView(shot,[-176.54,2.1,-87.44],[-182.55,2.25,-96.59],65);
 if(shot==="under-the-bridge")return wardView(shot,[-177.79,10.3,-106.88],[-179.5,1.07,-124.19],63);
 throw Error("Unknown Junction collector view "+shot);
};
const westJunctionLiftWorks=westJunctionCollectors&&opt.has("west-junction-lift-works")?buildWestJunctionLiftWorks(scene,base,floorY):null;
const westJunctionFlumeWheel=westJunctionLiftWorks&&westJunctionWalk&&opt.has("west-junction-flume-wheel")?
 buildWestJunctionFlumeWheel(scene,base,floorY):null;
if(westJunctionFlumeWheel)window.westJunctionFlumeWheelReview=(progress,on,clock,aim)=>{
 westJunctionFlumeWheel.toggle(on);westJunctionFlumeWheel.at(clock);
 const f=westJunctionWalk.view(progress);
 return wardView("west-junction-flume-wheel",f.eye,aim??f.aim,f.fov);
};
const westJunctionStandingSeams=westJunctionFlumeWheel&&westJunctionPressureYards&&opt.has("west-junction-standing-seam-courts")?
 restoreWestJunctionStandingSeams(scene,base,westJunctionPressureYards.receipt.serviceYards):null;
if(westJunctionStandingSeams)window.westJunctionStandingSeamsReview=(eye,aim,on)=>{
 westJunctionStandingSeams.toggle(on);westJunctionFlumeWheel.at(3.2);
 return wardView("west-junction-copper-courts",eye,aim,65);
};
const westJunctionCopperReveal=westJunctionStandingSeams&&opt.has("west-junction-copper-reveal")?
 makeWestJunctionCopperReveal(westJunctionWalk,westJunctionFlumeWheel.receipt.location):null;
if(westJunctionCopperReveal)window.westJunctionCopperReveal=fraction=>{
 const f=westJunctionCopperReveal.frame(fraction);
 westJunctionFlumeWheel.at(f.clock);
 return {...f,...wardView(f.chapter,f.eye,f.aim,f.fov)};
};
const westJunctionVapour=westJunctionCopperReveal&&opt.has("west-junction-working-vapour")?
 buildWestJunctionWorkingVapour(scene,base,westJunctionPressureYards.receipt.serviceYards,westJunctionFlumeWheel.receipt):null;
if(westJunctionVapour)window.westJunctionVapourReview=(fraction,time,on)=>{
 const f=westJunctionCopperReveal.frame(fraction);westJunctionFlumeWheel.at(f.clock);
 westJunctionVapour.toggle(on);westJunctionVapour.at(time);
 return wardView("native-west-junction-working-vapour",f.eye,f.aim,f.fov);
};
const westJunctionAfterRain=westJunctionVapour&&opt.has("west-junction-after-rain")?
 buildWestJunctionAfterRain(scene,base,westJunctionPressureYards.receipt.serviceYards):null;
if(westJunctionAfterRain)window.westJunctionAfterRainReview=(fraction,on)=>{
 const f=westJunctionCopperReveal.frame(fraction);westJunctionFlumeWheel.at(f.clock);westJunctionVapour.at(f.clock);
 westJunctionAfterRain.toggle(on);
 return wardView("west-junction-after-rain",f.eye,f.aim,f.fov);
};
const linkedWestTower=westJunctionLiftWorks&&westTowerCrown?buildWestTowerWeatheredSignals(base,westTowerCrown):null;
if(westJunctionLiftWorks&&linkedWestTower)window.westJunctionLiftWorksReview=(shot,enabled)=>{
 westJunctionLiftWorks.toggle(enabled);
 linkedWestTower.toggle(enabled);
 if(shot==="from-the-stone-road")return wardView(shot,[-147.88,2.01,-88.27],[-171.29,7.65,-93.7],65);
 if(shot==="grounded-stops")return wardView(shot,[-150.66,2.03,-91.12],[-158.47,6.08,-99.06],70);
 if(shot==="counterweight-and-glass")return wardView(shot,[-150.4,4.07,-118.2],[-156.5,7.08,-106.6],65);
 if(shot==="bridge-and-lookout")return wardView(shot,[-169.55,20.55,-89.6],[-210.8,19.67,-56.07],65);
 if(shot==="workyard-return")return wardView(shot,[-192.3,1.74,-95.5],[-174.39,7.33,-107.4],64);
 throw Error("Unknown Junction lift scene view "+shot);
};
if(westJunctionWalk)window.westJunctionSceneWalk=(fraction,on=true)=>{
 westJunctionShelterbelt.toggle(on);
 westJunctionApproachFabric.toggle(on);
 const shot=westJunctionWalk.view(fraction);
 return {...shot,...wardView("west-junction-approach",shot.eye,shot.aim,shot.fov)};
};
if(westJunctionWalk)window.westJunctionSceneOverview=(shot,on=true)=>{
 westJunctionShelterbelt.toggle(on);
 westJunctionApproachFabric.toggle(on);
 if(shot==="from-bridge")return wardView(shot,[-172.4,19.59,-103.6],[-200,16.8,-102.3],66);
 if(shot==="across-both-yards")return wardView(shot,[-180,24,-79],[-196,4.25,-109],68);
 throw Error("Unknown Junction approach overview "+shot);
};
const shardbreakRidgeHamlet=joinedWalk&&shardbreakDolomite&&cliffCistern&&opt.has("shardbreak-ridge-keeper-hamlet")?buildShardbreakRidgeKeeperHamlet(scene):null;
const eastIronwash=shardbreakRidgeHamlet&&eastWaterArch&&opt.has("east-ironwash-settling-pools")?buildEastIronwashSettlingPools(scene,eastValleyTerraceOrchards?.receipt.verifiedFootings):null;
const eastContinuousWatershed=shardbreakRidgeHamlet&&opt.has("east-valley-continuous-watershed")?buildEastValleyContinuousWatershed(scene):null;
const eastGrownFloor=eastContinuousWatershed&&opt.has("east-grown-forest-floor")?growEastForestFloor(scene):null;
const shardbreakLayeredAir=shardbreakRidgeHamlet&&opt.has("shardbreak-layered-valley-air")?buildShardbreakLayeredValleyAir(scene):null;
const shardbreakRockPockets=shardbreakRidgeHamlet&&opt.has("shardbreak-rock-pocket-woodland")?buildShardbreakRockPocketWoodland(scene,opt.has("shardbreak-keeper-switchbacks")?isNearShardbreakKeeperSwitchback:null):null;
const shardbreakKeeperSwitchbacks=shardbreakRidgeHamlet&&opt.has("shardbreak-keeper-switchbacks")?buildShardbreakKeeperSwitchbacks(scene,shardbreakRidgeHamlet.receipt):null;
if(shardbreakRidgeHamlet)window.shardbreakHamletReview=(shot,on)=>{
 shardbreakRidgeHamlet.toggle(on);
 if(shot==="ridge-from-east-gate")return wardView(shot,[7.1,2.07,1.62],[119,27,-4],58);
 if(shot==="across-the-forge-yards")return wardView(shot,[43.7,6.21,11.6],[121,36,-6.6],62);
 if(shot==="from-the-stone-bridge")return wardView(shot,[75.56,19.45,-18.32],[129.23,40.0,-10.35],61);
 if(shot==="elevation-from-the-valley")return wardView(shot,[86.2,55.8,-50.31],[145.75,52.62,-9.3],67);
 if(shot==="weather-lofts-and-stairs")return wardView(shot,[109.25,57.2,-54.93],[141.15,52.05,-22.2],65);
 if(shot==="toward-south-watch")return wardView(shot,[139.8,69.67,-13.55],[160.4,62.3,24.81],62);
 throw Error("Unknown Shardbreak ridge scene: "+shot);
};
if(shardbreakLayeredAir)window.shardbreakLayeredAirReview=(shot,on)=>{
 shardbreakLayeredAir.toggle(on);
 if(shot==="ridge-from-east-gate")return wardView(shot,[7.1,2.07,1.62],[119,27,-4],58);
 if(shot==="across-the-forge-yards")return wardView(shot,[43.7,6.21,11.6],[121,36,-6.6],62);
 if(shot==="waterworks-from-civic")return wardView(shot,[-41.8,22.7,-17.7],[103,23,-5],63);
 if(shot==="below-the-galleries")return wardView(shot,[74.38,2.1,-2.28],[100.21,20.1,-4.65],64);
 if(shot==="weather-lofts-and-stairs")return wardView(shot,[109.25,57.2,-54.93],[141.15,52.05,-22.2],65);
 throw Error("Unknown Shardbreak atmosphere view: "+shot);
};
if(shardbreakRockPockets)window.shardbreakWoodlandReview=(shot,on)=>{
 shardbreakRockPockets.toggle(on);
 if(shot==="ridge-from-east-gate")return wardView(shot,[7.1,2.07,1.62],[119,27,-4],58);
 if(shot==="across-the-forge-yards")return wardView(shot,[43.7,6.21,11.6],[121,36,-6.6],62);
 if(shot==="from-the-stone-bridge")return wardView(shot,[75.56,19.45,-18.32],[129.23,40.0,-10.35],61);
 if(shot==="elevation-from-the-valley")return wardView(shot,[86.2,55.8,-50.31],[145.75,52.62,-9.3],67);
 if(shot==="weather-lofts-and-stairs")return wardView(shot,[109.25,57.2,-54.93],[141.15,52.05,-22.2],65);
 throw Error("Unknown Shardbreak woodland view: "+shot);
};
if(eastContinuousWatershed)window.eastContinuousWatershedReview=(shot,on)=>{
 eastContinuousWatershed.toggle(on);
 if(shot==="waterworks-from-civic")return wardView(shot,[-41.8,22.7,-17.7],[103,23,-5],63);
 if(shot==="east-valley-wide")return wardView(shot,[37.28,31.38,-41.5],[127.39,19.65,13.91],68);
 if(shot==="orchard-spur")return wardView(shot,[29.38,8.35,-32.3],[99.49,14.61,-55.65],63);
 if(shot==="across-the-ridge")return wardView(shot,[91.61,53.8,47.84],[159.73,38.21,99.61],65);
 if(shot==="ridge-from-east-gate")return wardView(shot,[7.1,2.07,1.62],[119,27,-4],58);
 throw Error("Unknown East valley watershed view: "+shot);
};
if(shardbreakKeeperSwitchbacks)window.shardbreakKeeperSwitchbackReview=(shot,on)=>{
 shardbreakKeeperSwitchbacks.toggle(on);
 if(shot==="ridge-from-east-gate")return wardView(shot,[7.1,2.07,1.62],[119,27,-4],58);
 if(shot==="from-the-stone-bridge")return wardView(shot,[75.56,19.45,-18.32],[129.23,40.0,-10.35],61);
 if(shot==="weather-lofts-and-stairs")return wardView(shot,[109.25,57.2,-54.93],[141.15,52.05,-22.2],65);
 if(shot==="ridge-crossing")return wardView(shot,[133.58,62.75,-35.3],[147.35,54.82,-13.38],65);
 if(shot==="toward-south-watch")return wardView(shot,[146.2,59.6,-7.12],[161.62,60.31,16.7],66);
 if(shot==="from-above-the-lofts")return wardView(shot,[119.64,75.5,6.27],[154.89,52.77,-12.98],70);
 throw Error("Unknown Ridge switchback view: "+shot);
};
if(eastIronwash)window.eastIronwashReview=(shot,on)=>{
 eastIronwash.toggle(on);
 if(shot==="boardwalk-with-weir")return wardView(shot,[56.23,2.91,34.97],[72.88,5.31,31.35],65);
 if(shot==="holding-pool")return wardView(shot,[56.71,4.04,30.62],[70.69,2.65,36.15],66);
 if(shot==="filter-meadow")return wardView(shot,[75.07,2.94,47.62],[84.38,4.76,46.5],64);
 if(shot==="from-the-gravel-works")return wardView(shot,[54.57,6.45,21.61],[71.46,3.27,39.72],64);
 if(shot==="watershed-relationship")return wardView(shot,[55.14,13.45,14.3],[84.83,6.17,43.91],66);
 throw Error("Unknown East settling waters view: "+shot);
};
const shardbreakRoadReveal=shardbreakRidgeHamlet&&eastProof&&opt.has("shardbreak-east-road-reveal")?planShardbreakEastRoadReveal(scene,eastProof.floorEast):null;
const dynamicEastWater=eastIronwash&&shardbreakRoadReveal&&opt.has("shardbreak-water-motion")?addShardbreakWaterMotion(scene):null;
const eastRoadWatercatchRunnels=shardbreakRoadReveal&&eastProof&&opt.has("east-road-watercatch-runnels")?
 addEastRoadWatercatchRunnels(scene,eastProof.sampleEast):null;
if(shardbreakRoadReveal)window.shardbreakEastRoadReveal=fraction=>{
 eastRoadWatercatchRunnels?.time(fraction*20);
 dynamicEastWater?.time(fraction*20);
 const frame=shardbreakRoadReveal.shot(fraction);
 return {...frame,...wardView("shardbreak-east-road-reveal",frame.eye,frame.aim,frame.fov)};
};
const civicEastApproach=shardbreakRoadReveal&&opt.has("civic-east-approach")?planCivicEastApproach(scene,floorY,eastProof.floorEast,shardbreakRoadReveal):null;
const shardbreakPortalFinish=shardbreakPass&&opt.has("shardbreak-portal-finish")?
 shadeShardbreakPortalInterior(scene,shardbreakPass):null;
if(shardbreakPortalFinish)window.shardbreakPortalFinishReview=(id,on)=>{
 shardbreakPortalFinish.toggle(on);
 const mouth=shardbreakPortalFinish.receipt.originalMouth,back=shardbreakPortalFinish.receipt.originalBack;
 const p=id==="vault"?[mouth+5.65,2.14,.34]:id==="threshold"?[mouth-3.5,2.04,.47]:id==="distant"?[mouth-15.4,2.0,.56]:null;
 if(!p)throw Error("Unknown Shardbreak stone chamber view "+id);
 return {...wardView(id,p,[back,4.15,.43],63),finish:shardbreakPortalFinish.receipt};
};
const shardbreakSpillwayPools=civicEastApproach&&eastProof&&opt.has("shardbreak-spillway-pools")?
 stageShardbreakSpillwayPools(scene,eastProof.sampleEast):null;
if(shardbreakSpillwayPools)window.shardbreakSpillwayPoolsReview=(shot,on,phase=2.25)=>{
 shardbreakSpillwayPools.toggle(on);shardbreakSpillwayPools.time(phase);
 shardbreakSpillwayAir?.time(phase);
 const cameras={north:[[82.45,6.96,-34.11],[94,2.42,-40.17]],south:[[83.11,5.8,25.81],[97,1.28,19.61]],
  threshold:[[92.36,2.73,3.95],[103.57,3.5,20.31]],overlook:[[77,20,-8],[99.6,4.4,-10.69]]};
 const aim=cameras[shot];if(!aim)throw Error("Unknown spillway basin view "+shot);
 return {...wardView(shot,aim[0],aim[1],67),pools:shardbreakSpillwayPools.receipt};
};
const westShardbreakTour=civicEastApproach&&opt.has("west-to-shardbreak-prologue")?
 planWestToShardbreakPrologue(scene,floorY,civicEastApproach):null;
if(westShardbreakTour)window.westToShardbreakTour=t=>{
 const frame=westShardbreakTour.shot(t);
 wardAwningWind?.time(t*57);
 shardbreakSpillwayPools?.time(t*57);
 shardbreakSpillwayAir?.time(t*57);
 eastRoadWatercatchRunnels?.time(t*57);
 dynamicEastWater?.time(t*57);
 return {...frame,...wardView(frame.chapter,frame.eye,frame.aim,frame.fov),tour:westShardbreakTour.receipt};
};
const shardbreakSpillwayAir=civicEastApproach&&cliffCistern&&opt.has("shardbreak-spillway-air")?addShardbreakSpillwayAir(scene):null;
if(civicEastApproach)window.civicEastApproachReview=(t,clock=t*28)=>{
 shardbreakSpillwayAir?.time(clock);
 shardbreakSpillwayPools?.time(clock);
 eastRoadWatercatchRunnels?.time(t*28);
 dynamicEastWater?.time(t*28);
 const frame=civicEastApproach.shot(t);
 return {...frame,...wardView(frame.chapter,frame.eye,frame.aim,frame.fov),route:civicEastApproach.receipt};
};
if(shardbreakSpillwayAir)window.shardbreakSpillwayAirReview=(shot,on,clock=10)=>{
 shardbreakSpillwayAir.toggle(on);shardbreakSpillwayAir.time(clock);
 let frame;
 if(shot==="north lip")frame=wardView(shot,[83.75,3.48,-34.32],[95.22,3.1,-38.05],62);
 else if(shot==="south lip")frame=wardView(shot,[87.4,3.64,27.2],[100.6,3.2,21.13],62);
 else if(shot==="road")frame=window.civicEastApproachReview(0.89,clock);
 else throw Error("Unknown spillway air view "+shot);
 return {...frame,spillwayAir:shardbreakSpillwayAir.receipt};
};
const eastGateRainhouses=civicEastApproach&&opt.has("east-gate-rainhouses")?
 buildEastGateRainhouses(scene,eastProof.floorEast,civicEastApproach.receipt):null;
if(eastGateRainhouses)window.eastGateRainhousesReview=(t,on)=>{
 eastGateRainhouses.toggle(on);
 shardbreakWideLight?.invalidate();
 const frame=window.civicEastApproachReview(t);
 return {...frame,rainhouses:eastGateRainhouses.receipt};
};
const eastGateRainSills=civicEastApproach&&opt.has("east-gate-rain-sills")?buildEastGateRainSills(scene,floorY,civicEastApproach.receipt):null;
if(eastGateRainSills)window.eastGateRainSillsReview=(t,on)=>{
 eastGateRainSills.toggle(on);
 shardbreakWideLight?.invalidate();
 const frame=window.civicEastApproachReview(t);
 return {...frame,rainSill:eastGateRainSills.receipt,gateMasonry:eastGateMasonry?.protectedWidth};
};
const eastGateWeatherline=civicEastApproach&&opt.has("east-gate-weatherline")?
 dressEastGateWeatherline(scene,civicEastApproach.receipt):null;
if(eastGateWeatherline)window.eastGateWeatherlineReview=(t,on)=>{
 eastGateWeatherline.toggle(on);
 const frame=window.civicEastApproachReview(t);
 return {...frame,weatherline:eastGateWeatherline.receipt};
};
if(shardbreakRidgeHamlet&&opt.has("shardbreak-wide-composition-light")){
 shardbreakWideLight=buildShardbreakWideCompositionLight(scene,sun,renderer,{
  staticShadows:opt.has("shardbreak-fixed-proof-shadow"),
  treatment:opt.has("shardbreak-long-shadow-hour")?"long-shadow":"wide"
 });
 if(shardbreakRoadReveal)window.shardbreakLightingRouteReview=(t,on)=>{
  if(opt.has("shardbreak-long-shadow-hour"))shardbreakWideLight.setTreatment(on?"long-shadow":"wide");
  else shardbreakWideLight.toggle(on);
  shardbreakWideLight.invalidate();return window.shardbreakEastRoadReveal(t);
 };
 window.shardbreakWideLightReview=(shot,on)=>{
  shardbreakWideLight.toggle(on);
  shardbreakWideLight.invalidate();
  if(shot==="waterworks-from-civic")return wardView(shot,[-41.8,22.7,-17.7],[103,23,-5],63);
  if(shot==="ridge-from-east-gate")return wardView(shot,[7.1,2.07,1.62],[119,27,-4],58);
  if(shot==="across-the-forge-yards")return wardView(shot,[43.7,6.21,11.6],[121,36,-6.6],62);
  if(shot==="elevation-from-the-valley")return wardView(shot,[86.2,55.8,-50.31],[145.75,52.62,-9.3],67);
  if(shot==="within-the-valley")return wardView(shot,[55.14,13.45,14.3],[84.83,6.17,43.91],66);
  throw Error("Unknown Shardbreak wide light view: "+shot);
 };
}
const stableWorkingLane=stablePastureSightlines&&opt.has("stable-shepherd-lane")?buildStableShepherdLane(scene,base,floorY):null;
const stableWorkingVerge=stableWorkingLane?buildStableWorkingVergeFabric(scene,base):null;
if(stableWorkingLane&&stableWorkingVerge)window.stableWorkingLaneReview=(shot,on)=>{
 stableWorkingLane.toggle(on);
 stableWorkingVerge.toggle(on);
 if(shot==="from-town-toward-pastures")return wardView(shot,[-36.82,2.02,-78.23],[-39.13,2.71,-112.1],66);
 if(shot==="west-field-gateway")return wardView(shot,[-39.78,1.87,-106.14],[-49.89,2.55,-103.1],62);
 if(shot==="east-hedge-and-fence")return wardView(shot,[-36.4,1.88,-114.1],[-26.08,3.27,-99.66],63);
 if(shot==="courtyard-and-hoof-track")return wardView(shot,[-40.24,15.57,-121.79],[-32.65,1.71,-81.08],67);
 if(shot==="town-facing-track")return wardView(shot,[-38.22,1.97,-112.18],[-35.78,4.0,-73.12],65);
 throw Error("Unknown North Stable working lane view: "+shot);
};
const northOvalInfield=joinedWalk&&northCourseSawtooth&&northCourseGround&&opt.has("north-oval-infield-landscape")?buildNorthOvalInfieldLandscape(scene,base,floorY):null;
const northOvalClearGround=northOvalInfield?clearNorthOvalWorkingSightlines(scene,base):null;
if(northOvalInfield)window.northOvalInfieldReview=(shot,on)=>{
 northOvalInfield.toggle(on);
 if(shot==="start-gate-beyond-the-fields")return wardView(shot,[-42.1,2.1,-150.81],[-103.3,6.12,-184.1],64);
 if(shot==="side-of-the-south-apron")return wardView(shot,[-116.2,2.04,-154.8],[-109.8,3.07,-184.3],66);
 if(shot==="over-the-whole-oval")return wardView(shot,[-97.5,36.7,-161.5],[-139.2,2.5,-189.8],68);
 if(shot==="first-turn-and-marshals")return wardView(shot,[-181.14,4.22,-208.6],[-164.8,4.17,-184.05],66);
 if(shot==="from-inside-the-circuit")return wardView(shot,[-118.7,3.25,-194.0],[-148.79,3.42,-204.6],64);
 throw Error("Unknown North Oval infield view: "+shot);
};
const parkGardenThroughWalk=parkOrchardProcession&&opt.has("park-garden-through-walk")?makeParkGardenWalk(scene,parkOrchardProcession,floorY):null;
const parkLivingNursery=parkGardenThroughWalk&&opt.has("park-living-nursery")?growParkGlasshouseNursery(scene,base,floorY):null;
const parkNurseryShelterCourts=parkGardenThroughWalk&&opt.has("park-nursery-shelter-courts")?
 buildParkNurseryShelterCourts(scene,base,floorY):null;
const parkNurseryBackGardenWoods=parkGardenThroughWalk&&opt.has("park-nursery-back-garden-woods")?
 buildParkNurseryBackGardenWoods(scene,base,floorY):null;
if(parkGardenThroughWalk)window.parkGardenThroughWalk=t=>{
 const r=parkGardenThroughWalk.frame(t);parkLivingNursery?.at(t*14.0);
 return {...r,...wardView("park-garden-through-walk",r.eye,r.aim,r.fov)};
};
const parkOrchardTerrainFolds=parkGardenThroughWalk&&opt.has("park-orchard-terrain-folds")?
 fitOrchardTerrainFolds(scene,floorY,parkGardenThroughWalk):null;
if(parkOrchardTerrainFolds)window.parkOrchardTerrainFoldsReview=(t,on)=>{
 parkOrchardTerrainFolds.toggle(on);
 const frame=window.parkGardenThroughWalk(t);
 return {...frame,terraces:parkOrchardTerrainFolds.receipt,route:parkGardenThroughWalk.receipt};
};
if(parkGardenThroughWalk&&opt.has("park-garden-sunbreak")){
 parkGardenSunbreak=composeParkGardenSunbreak(scene,sun,renderer);
 const meadow=fitParkOrchardLoam(scene,base,parkGardenThroughWalk);
 window.parkGardenSunbreakReview=(t,on)=>{
  parkGardenSunbreak.toggle(on);meadow.toggle(on);
  const frame=window.parkGardenThroughWalk(t);
  return {...frame,look:parkGardenSunbreak.receipt,meadow:meadow.receipt,route:parkGardenThroughWalk.receipt};
 };
}
const parkEastOrchardWindbreak=parkGardenThroughWalk&&opt.has("park-east-orchard-windbreak")?
 plantParkOrchardWindbreak(scene,floorY,parkGardenThroughWalk):null;
if(parkEastOrchardWindbreak)window.parkEastOrchardWindbreakReview=(t,on)=>{
 parkEastOrchardWindbreak.toggle(on);
 const frame=window.parkGardenThroughWalk(t);
 return {...frame,windbreak:parkEastOrchardWindbreak.receipt,route:parkGardenThroughWalk.receipt};
};
const stableCurtainFrontages=joinedWalk&&opt.has("stable-curtain-frontages")?buildNorthStableCurtainFrontages(scene,base):null;
if(stableCurtainFrontages)window.stableCurtainFrontagesReview=(shot,on)=>{
 stableCurtainFrontages.toggle(on);
 if(shot==="stable-road-and-town-roofs")return wardView(shot,[-37.31,2.05,-81.73],[-56.61,7.9,-57.02],66);
 if(shot==="shot-from-the-fence-line")return wardView(shot,[-51.35,2.31,-78.75],[-59.84,7.96,-58.81],64);
 if(shot==="from-the-west-pasture")return wardView(shot,[-76.85,8.5,-71.1],[-60.56,9.4,-58.25],66);
 if(shot==="workfront-height")return wardView(shot,[-61.31,12.4,-67.7],[-55.26,9.76,-58.41],64);
 if(shot==="over-the-stable-threshold")return wardView(shot,[-34.02,12.8,-72.8],[-57.98,8.4,-57.13],65);
 throw Error("Unknown stable elevated workfront view: "+shot);
};
const northOvalTurfAndHardwood=northOvalInfield&&opt.has("north-oval-turf-and-hardwood")?refineNorthOvalTurfAndHardwood(scene):null;
if(northOvalTurfAndHardwood)window.northOvalFinishReview=(shot,on)=>{
 northOvalTurfAndHardwood.toggle(on);return window.northOvalInfieldReview(shot,true);
};
if(northOvalClearGround)window.northOvalClearGroundReview=(shot,on)=>{
 northOvalClearGround.toggle(on);return window.northOvalInfieldReview(shot,true);
};
const sweptNorthMeadow=northOvalInfield&&opt.has("north-oval-swept-meadow")?buildSweptNorthMeadow(scene,base,floorY):null;
if(sweptNorthMeadow)window.sweptNorthMeadowReview=(shot,on)=>{
 sweptNorthMeadow.toggle(on);return window.northOvalInfieldReview(shot,true);
};
if(eastGrownFloor)window.eastGrownFloorReview=(shot,on)=>{
 eastGrownFloor.toggle(on);
 const result=window.eastContinuousWatershedReview(shot,true);
 return {result,floor:eastGrownFloor.receipt};
};
const shardbreakCliffFinish=shardbreakRockPockets&&opt.has("shardbreak-weathered-cliff-outcrop")?
 finishShardbreakCliffOutcrop(scene,shardbreakKeeperSwitchbacks?isNearShardbreakKeeperSwitchback:null):null;
if(shardbreakCliffFinish)window.shardbreakCliffFinishReview=(shot,on)=>{
 shardbreakCliffFinish.toggle(on);return window.eastContinuousWatershedReview(shot,true);
};
if(parkLivingNursery)window.parkLivingNurseryReview=(t,on)=>{
 parkLivingNursery.toggle(on);return window.parkGardenThroughWalk(t);
};
const westReservoirWoods=westJunctionWalk&&opt.has("west-reservoir-boundary-woods")?buildWestReservoirBoundaryWoods(scene,base,floorY):null;
if(westReservoirWoods)window.westReservoirWoodsReview=(t,on)=>{
 westReservoirWoods.toggle(on);
 if(t==="ridge-wide")return wardView(t,[-169.55,20.55,-89.6],[-207.5,4.8,-88.0],63);
 if(t==="north-shoulder")return wardView(t,[-155.37,2.35,-84.3],[-174.8,6.2,-65.4],65);
 return window.westJunctionSceneWalk(t);
};
const rangeExercisePromenade=joinedWalk&&rangeCoppiceSkyline&&opt.has("range-exercise-promenade")?
 planRangeGateToExerciseGrounds(scene,base,floorY):null;
if(rangeExercisePromenade)window.rangeExercisePromenade=t=>{
 const r=rangeExercisePromenade.view(t);return {...r,...wardView("range-exercise-promenade",r.eye,r.aim,r.fov)};
};
if(dynamicEastWater)window.shardbreakWaterMotionReview=(shot,t,on)=>{
 dynamicEastWater.toggle(on);dynamicEastWater.time(t);
 if(shot==="holding-pool"||shot==="boardwalk-with-weir")return window.eastIronwashReview(shot,true);
 return window.shardbreakWideLightReview(shot,true);
};
const rangePromenadeLandscape=rangeExercisePromenade&&opt.has("range-promenade-landscape")?renovateRangePromenadeLandscape(scene,base,floorY):null;
if(rangePromenadeLandscape)window.rangePromenadeLandscapeReview=(t,on)=>{
 rangePromenadeLandscape.toggle(on);return window.rangeExercisePromenade(t);
};
const rangeCanopyBeds=rangePromenadeLandscape&&opt.has("range-native-shrub-canopies")?replaceRangeNativeShrubCanopies(scene,base,floorY):null;
if(rangeCanopyBeds)window.rangeNativeShrubCanopiesReview=(t,on)=>{
 rangeCanopyBeds.toggle(on);return window.rangeExercisePromenade(t);
};
const rangeTerracedCommons=rangeCanopyBeds&&opt.has("range-terraced-commons")?
 growRangeTerracedCommons(scene,base,floorY,rangeExercisePromenade.view):null;
if(rangeTerracedCommons)window.rangeTerracedCommonsReview=(t,on)=>{
 rangeTerracedCommons.toggle(on);return window.rangeExercisePromenade(t);
};
const wardAwningWind=(civicCanopyCourts||marketStreetSails)&&opt.has("ward-awning-wind")?animateWardAwnings(scene):null;
if(wardAwningWind)window.wardAwningWindReview=(key,t,on)=>{
 wardAwningWind.toggle(on);wardAwningWind.time(t);
 if(!civicCanopyCourts)throw Error("Civic art seat not enabled");
 return window.civicCanopyCourtsReview(key,true);
};
const rangeWayfarerPavilions=rangeTerracedCommons&&opt.has("range-wayfarer-pavilions")?
 buildRangeWayfarerPavilions(scene,base,floorY,rangeExercisePromenade.view):null;
if(rangeWayfarerPavilions)window.rangeWayfarerPavilionsReview=(t,on)=>{
 rangeWayfarerPavilions.toggle(on);return window.rangeExercisePromenade(t);
};
const rangeStoneCatchwaters=rangeWayfarerPavilions&&opt.has("range-stone-catchwaters")?
 buildRangeStoneCatchwaters(scene,base,floorY,rangeExercisePromenade.view):null;
if(rangeStoneCatchwaters){
 window.rangeStoneCatchwaterReview=(progress,time,on,aim=null)=>{
  rangeStoneCatchwaters.toggle(on);rangeStoneCatchwaters.time(time);
  if(!aim)return window.rangeExercisePromenade(progress);
  const f=rangeExercisePromenade.view(progress);
  return wardView("range-catchwater-from-original-path",f.eye,aim,f.fov);
 };
}
const rangeSpringAqueduct=rangeStoneCatchwaters&&opt.has("range-spring-aqueduct")?
 buildRangeSpringAqueduct(scene,base,floorY,rangeExercisePromenade.view):null;
if(rangeSpringAqueduct)window.rangeSpringAqueductReview=(progress,on,aim=null)=>{
 rangeSpringAqueduct.toggle(on);
 rangeStoneCatchwaters.time(progress*24);
 if(!aim)return window.rangeExercisePromenade(progress);
 const f=rangeExercisePromenade.view(progress);
 return wardView("range-spring-aqueduct",f.eye,aim,f.fov);
};
const rangeCatchwaterBankGardens=rangeSpringAqueduct&&opt.has("range-catchwater-bank-gardens")?
 growRangeCatchwaterBanks(scene,base,floorY,rangeExercisePromenade.view,rangeStoneCatchwaters.receipt.rows):null;
if(rangeCatchwaterBankGardens)window.rangeCatchwaterBankGardensReview=(progress,on,time,aim=null)=>{
 rangeCatchwaterBankGardens.toggle(on);
 return window.rangeStoneCatchwaterReview(progress,time,true,aim);
};
const rangeWaterlineWalk=rangeCatchwaterBankGardens&&opt.has("range-waterline-walk")?
 makeRangeWaterlineWalk(rangeExercisePromenade,rangeStoneCatchwaters.receipt.rows,rangeSpringAqueduct.receipt.mount):null;
if(rangeWaterlineWalk)window.rangeWaterlineReveal=t=>{
 const f=rangeWaterlineWalk.frame(t);
 rangeStoneCatchwaters.time(f.waterClock);
 return {...f,...wardView(f.chapter,f.eye,f.aim,f.fov)};
};
const rangeSpringCourt=rangeWaterlineWalk&&opt.has("range-spring-court")?
 buildRangeSpringCourt(scene,floorY,rangeSpringAqueduct.receipt,rangeExercisePromenade.view):null;
const rangeSpringCourtApproach=rangeSpringCourt?buildRangeSpringCourtApproach(scene,base,floorY,rangeExercisePromenade.view,rangeSpringCourt):null;
if(rangeSpringCourtApproach)window.rangeSpringCourtReview=(seat,on,time)=>{
 const t=Math.max(0,Math.min(1,seat)),p=rangeSpringCourtApproach.curve.getPointAt(t);
 const y=floorY(p.x,p.z);
 if(!Number.isFinite(y))throw Error("Spring branch camera is off the native floor");
 const [sx,sz,angle]=rangeSpringCourt.receipt.originalSpringMount;
 const end=new T.Box3().setFromObject(rangeSpringCourt.root,true).getCenter(new T.Vector3());
 const frame={eye:[p.x,y+1.71,p.z],aim:[end.x,2.18+t*.32,end.z],fov:62-t*9.8};
 rangeSpringCourt.toggle(on);rangeSpringCourtApproach.toggle(on);rangeSpringCourt.time(time);rangeStoneCatchwaters.time(t*22);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 return {...frame,...wardView("Range spring catchcourt",frame.eye,frame.aim,frame.fov),springCourt:rangeSpringCourt.receipt,
   branch:rangeSpringCourtApproach.receipt};
};
if(rangeSpringCourtApproach&&hoverYardSurface&&hoverYardEastWorklanes&&hoverYardSpectatorCourts)
 window.rangeHoverConnectionReview=(seat,on)=>{
  // Toggle existing weathering and three fixed courts together. The aqueduct
  // path and working spring stay in place in both halves of the comparison.
  hoverYardSurface.toggle(on);hoverYardEastWorklanes.toggle(on);hoverYardSpectatorCourts.toggle(on);
  const climate=(crossZoneShadowAtlas??shardbreakWideLight);climate?.invalidate();
  const v={behindSpring:[[-97.85,2.44,136.84],[-135.90,3.26,144.21],62],
    arrival:[[-113.6,1.87,130.32],[-154.34,2.26,143.01],66],
    publicCourt:[[-125.34,3.2,117.70],[-153.75,2.97,141.55],65]};
  const q=v[seat];
  const frame=q?wardView(seat,q[0],q[1],q[2]):window.rangeSpringCourtReview(.88,true,1.0);
  return {...frame,courts:hoverYardSpectatorCourts.receipt,lanes:hoverYardEastWorklanes.receipt,
   ridingFloor:hoverYardSurface.receipt,mainSpringRemains:true};
 };
const hoverWestCoppice=rangeSpringCourtApproach&&hoverYardSpectatorCourts&&opt.has("hover-west-coppice-horizon")?buildHoverWestCoppiceHorizon(scene,base):null;
if(hoverWestCoppice)window.hoverWestCoppiceReview=(seat,on)=>{
 hoverWestCoppice.toggle(on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const camera={approach:[[-120.45,1.92,137.44],[-232.59,3.44,161.58],65],
  launch:[[-169.70,2.18,145.49],[-239.8,4.41,148.16],61],
  overlook:[[-148.87,11.84,164.3],[-231.97,6.35,172.56],67]};
 const q=camera[seat];
 const frame=q?wardView(seat,q[0],q[1],q[2]):window.rangeSpringCourtReview(.88,true,1.0);
 return {...frame,horizon:hoverWestCoppice.receipt};
};
const hoverSouthTerraceBelt=hoverWestCoppice&&opt.has("hover-south-terrain-belt")?
 buildHoverSouthTerrainBelt(scene,base):null;
if(hoverSouthTerraceBelt)window.hoverSouthLandscapeReview=(seat,on)=>{
 hoverSouthTerraceBelt.toggle(on);
 const cameras={largeLanding:[[-171.8,4.63,175.4],[-201.9,6.6,241.14],66],
  courseEdge:[[-198.43,2.06,209.02],[-214.8,3.93,241.65],62],
  acrossFromShelter:[[-137.28,2.37,151.58],[-169.45,3.69,239.60],66],
  overlook:[[-177.69,19.85,175.63],[-214.7,5.79,239.98],69]};
 const q=cameras[seat];if(!q)throw Error("Unknown southern course camera");
 return {...wardView(seat,q[0],q[1],q[2]),belt:hoverSouthTerraceBelt.receipt};
};
const ridingStoneBowl=hoverSouthTerraceBelt&&opt.has("hover-stone-riding-bowl")?buildHoverStoneRidingBowl(base):null;
if(ridingStoneBowl)window.ridingStoneBowlReview=(seat,on)=>{
 ridingStoneBowl.toggle(on);
 const cams={rails:[[-181.6,2.11,192.14],[-211.8,1.93,216.2],62],
  perimeter:[[-196.8,2.12,216.1],[-216.3,2.84,215.62],63],
  bowlSide:[[-230.4,2.83,209.32],[-211.7,2.60,216.1],66],
  overlook:[[-192.7,15.24,195.42],[-212.3,1.35,215.52],69]};
 const q=cams[seat];if(!q)throw Error("Unknown riding bowl camera");
 return {...wardView(seat,q[0],q[1],q[2]),nativeBowl:ridingStoneBowl.receipt};
};
const rangeBermCrownWoods=rangeWaterlineWalk&&opt.has("range-berm-crown-woods")?
 buildRangeBermCrownWoods(scene,base):null;
if(rangeBermCrownWoods)window.rangeBermCrownWoodsReview=(progress,on,aim=null)=>{
 rangeBermCrownWoods.toggle(on);
 if(!aim)return window.rangeWaterlineReveal(progress);
 const f=rangeWaterlineWalk.frame(progress);
 rangeStoneCatchwaters.time(f.waterClock);
 return wardView("range-woodland",f.eye,aim,f.fov);
};
const mainStreetRoofLanterns=mainStreet&&opt.has("main-street-roof-lanterns")?crownMainStreetWithRoofLanterns(scene,base,townLots):null;
if(mainStreetRoofLanterns)window.mainStreetRoofLanternsReview=(key,on)=>{
 mainStreetRoofLanterns.toggle(on);
 if(key==="main-street-from-approach")return wardView(key,[-91.7,3.4,.42],[-59.4,8.5,.38],68);
 if(key==="between-the-rook-fronts")return wardView(key,[-77.87,1.79,.64],[-63.54,6.68,1.02],66);
 if(key==="whole-market-axis")return wardView(key,[-80.07,18.01,-25.8],[-59.46,8.90,1.46],65);
 if(key==="toward-civic-from-interior")return wardView(key,[-65.05,5.69,-.94],[-46.79,8.46,1.15],69);
 throw Error("Unknown market axis shot "+key);
};
const mainStreetLoomPalette=wardAwningWind&&marketStreetSails&&opt.has("main-street-loom-palette")?dyeMainStreetSails(scene):null;
if(mainStreetLoomPalette)window.mainStreetLoomPaletteReview=(key,on)=>{
 mainStreetLoomPalette.toggle(on);wardAwningWind.time(1.27);
 if(key==="market-entry")return wardView(key,[-91.7,2.08,.42],[-59.4,3.10,.38],68);
 if(key==="loom-from-below")return wardView(key,[-77.87,1.79,.64],[-63.54,5.08,1.02],66);
 if(key==="loom-from-bay")return wardView(key,[-72.15,5.47,-7.68],[-63.17,4.3,5.56],65);
 if(key==="cloth-and-skyline")return wardView(key,[-80.07,18.01,-25.8],[-59.46,8.90,1.46],65);
 throw Error("Unknown loom camera "+key);
};
const civicAvenueMaterials=westCivicWatercourse&&opt.has("civic-avenue-materials")?harmonizeCivicAvenueMaterials(scene):null;
if(civicAvenueMaterials)window.civicAvenueMaterialReview=(t,on)=>{
 civicAvenueMaterials.toggle(on);return window.westCivicWatercourseReview(t);
};
const civicStoneRainline=westCivicWatercourse&&opt.has("civic-stone-rainline")?fitCivicStoneRainline(scene,{includeWestGate:opt.has("civic-west-gate-prologue")}):null;
if(civicStoneRainline)window.civicStoneRainlineReview=(t,on)=>{
 civicStoneRainline.toggle(on);const frame=window.westCivicWatercourseReview(t);
 return {...frame,stone:civicStoneRainline.receipt,route:westCivicWatercourse.proof};
};
const civicPumpMasonry=westCivicWatercourse&&opt.has("civic-pump-masonry")?ageCivicPumpMasonry(scene):null;
if(civicMaturePlanes&&civicPumpMasonry)window.civicShadeAndWaterReview=(t,on)=>{
 civicPumpMasonry.toggle(on);const frame=window.civicMaturePlanesReview(t,on);
 return {...frame,masonry:civicPumpMasonry.receipt,route:westCivicWatercourse.proof};
};
const civicDyersVaults=westCivicWatercourse&&opt.has("civic-dyers-vaults")?hangCivicDyersVaults(scene,base,floorY,westCivicWatercourse,townLots):null;
if(civicDyersVaults)marketBasin?.street?.toggleOriginalMouthCloth(false);
if(westCivicWatercourse&&opt.has("civic-watercourt-bridgework"))window.civicWatercourtJoineryReview=(t,on)=>{
 workingWatercourt.toggleBridgework(on);
 const frame=window.westCivicWatercourseReview(t);
 return {...frame,bridges:workingWatercourt.receipt.bridges,route:westCivicWatercourse.proof};
};
const westWorkingPorches=westCivicWatercourse&&opt.has("west-street-working-porches")?buildWestWorkingPorches(scene,townLots,floorY):null;
if(westWorkingPorches)window.westWorkingPorchReview=(t,on)=>{
 westWorkingPorches.toggle(on);
 const frame=window.westCivicWatercourseReview(t);
 return {...frame,porches:westWorkingPorches.receipt,route:westCivicWatercourse.proof};
};
const livingWestTrades=westWorkingPorches&&opt.has("west-living-trades")?buildLivingWestTrades(scene,westWorkingPorches,floorY):null;
if(livingWestTrades)window.westLivingTradeReview=(key,phase,on)=>{
 const spot=livingWestTrades.stations[key];
 if(!spot)throw Error('Unknown west trade camera '+key);
 livingWestTrades.toggle(on);
 livingWestTrades.change(phase);
 const sign=Math.sign(spot.z),h=key==='scale'?1.28:key==='cloth'?1.65:1.43;
 const frame=wardView(key,[spot.x-2.45,spot.y+1.88,spot.z-sign*3.04],[spot.x,spot.y+h,spot.z],57);
 return {...frame,proof:livingWestTrades.proof,station:spot,route:westCivicWatercourse.proof};
};
const westStreetSurfaces=westWorkingPorches&&opt.has("west-street-weathered-surfaces")?repairWestStreetSurfaces(scene):null;
if(westStreetSurfaces)window.westStreetSurfaceReview=(t,on)=>{
 westStreetSurfaces.toggle(on);
 const frame=window.westCivicWatercourseReview(t);
 return {...frame,material:westStreetSurfaces.receipt,route:westCivicWatercourse.proof};
};
if(civicDyersVaults||civicStoneRainline)window.civicAfterRainReview=(t,active)=>{
 civicDyersVaults?.toggle(active);
 if(civicDyersVaults)marketBasin?.street?.toggleOriginalMouthCloth(!active);
 civicStoneRainline?.toggle(active);
 civicRevealLight?.toggle(active);
 const frame=window.westCivicWatercourseReview(t);
 return {...frame,route:westCivicWatercourse.proof,vaults:civicDyersVaults?.receipt,stone:civicStoneRainline?.receipt,light:civicRevealLight?.receipt};
};
const civicRooflineSwifts=(civicSquare||civicCanopyCourts)&&opt.has("civic-roofline-swifts")?addCivicRooflineSwifts(scene):null;
if(civicRooflineSwifts)window.civicRooflineSwiftsReview=(key,t,on)=>{
 civicRooflineSwifts.toggle(on);civicRooflineSwifts.time(t);
 if(key==="street-sky-window")return wardView(key,[-64.4,3.2,1.74],[-43.6,15.9,-14.3],65);
 if(key==="beacon-and-roofline")return wardView(key,[-45.09,4.8,13.25],[-34.31,21.45,-11.19],72);
 if(key==="roof-canopy-spread")return wardView(key,[-65.7,12.74,12.53],[-40.16,16.27,-7.1],69);
 throw Error("Unknown roofline flight camera "+key);
};
const watercourseHangingGardens=westCivicWatercourse&&opt.has("watercourse-hanging-gardens")?
 hangWatercourseGardens(scene,base,westCivicWatercourse):null;
if(watercourseHangingGardens)window.watercourseHangingGardensReview=(t,on)=>{
 watercourseHangingGardens.toggle(on);return window.westCivicWatercourseReview(t);
};
if(westCivicWatercourse&&opt.has("civic-reveal-directional-light")){
 civicRevealLight=composeCivicRevealLight(scene,sun,renderer,{includeWestGate:opt.has("civic-west-gate-prologue")});
 window.civicRevealDirectionalLightReview=(t,on)=>{
  civicRevealLight.toggle(on);return window.westCivicWatercourseReview(t);
 };
}
const eastRoadCoppiceCanopy=shardbreakRoadReveal&&eastValleyTerraceOrchards&&opt.has("east-road-coppice-canopy")?buildEastRoadCoppiceCanopy(scene):null;
const eastCoppiceLeafStructure=eastRoadCoppiceCanopy&&opt.has("east-coppice-leaf-structure")?refineEastCoppiceLeaves(scene,eastRoadCoppiceCanopy):null;
if(eastCoppiceLeafStructure)window.eastCoppiceLeafStructureReview=(shot,on)=>{
 eastCoppiceLeafStructure.toggle(on);(crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const seats={
  awnings:[[19.21,2.61,-2.24],[32.79,6.4,-13.69]],south:[[38.38,4.14,5.87],[47.11,6.01,15.97]],
  north:[[46.72,4.75,-7.86],[60.13,8.61,-15.42]],far:[[64.1,7.06,2.81],[76.64,8.42,-16.26]]
 };
 const q=seats[shot];if(!q)throw Error("Unknown East woodland view "+shot);
 return {...wardView(shot,q[0],q[1],67),coppiceLeaves:eastCoppiceLeafStructure.receipt};
};
if(eastRoadCoppiceCanopy)window.eastRoadCoppiceCanopyReview=(t,on)=>{
 eastRoadCoppiceCanopy.toggle(on);return window.shardbreakEastRoadReveal(t);
};
const eastRoadShoulderStonework=shardbreakRoadReveal&&eastProof&&opt.has("east-road-shoulder-stonework")?buildEastRoadShoulderStonework(scene,eastProof.floorEast):null;
if(eastRoadShoulderStonework)window.eastRoadWearReview=(t,on)=>{eastRoadShoulderStonework.toggle(on);return window.shardbreakEastRoadReveal(t);};
const braidedWeirMasonry=shardbreakRoadReveal&&opt.has("braided-weir-weathered-masonry")?weatherBraidedWeirMasonry(scene):null;
if(braidedWeirMasonry)window.braidedWeirMasonryReview=(t,on)=>{braidedWeirMasonry.toggle(on);return window.shardbreakEastRoadReveal(t);};
const shardbreakGalleryHoods=shardbreakRoadReveal&&cliffCistern&&opt.has("shardbreak-gallery-weather-hoods")?
 addShardbreakGalleryWeatherHoods(scene,cliffCistern):null;
if(shardbreakGalleryHoods)window.shardbreakGalleryHoodsReview=(t,on)=>{shardbreakGalleryHoods.toggle(on);return window.shardbreakEastRoadReveal(t);};
if(eastRoadWatercatchRunnels)window.eastRoadWatercatchReview=(t,on)=>{
 eastRoadWatercatchRunnels.toggle(on);return window.shardbreakEastRoadReveal(t);
};
if(parkNurseryShelterCourts)window.parkNurseryShelterCourtsReview=(t,on)=>{
 parkNurseryShelterCourts.toggle(on);return window.parkGardenThroughWalk(t);
};
if(parkNurseryBackGardenWoods)window.parkNurseryBackGardenReview=(t,on)=>{
 parkNurseryBackGardenWoods.toggle(on);return window.parkGardenThroughWalk(t);
};
const stableThresholdSaddleGate=opt.has("stable-saddle-gate-arch")?buildStableThresholdSaddleGate(scene,base,floorY):null;
if(stableThresholdSaddleGate)window.stableSaddleGateReview=(eye,look,on)=>{
 stableThresholdSaddleGate.toggle(on);return wardView("stable-saddle-gate",eye,look,64);
};
const eastForgeTerraceAwnings=shardbreakRoadReveal&&eastRoadWatercatchRunnels&&opt.has("east-forge-terrace-awnings")?
 buildEastForgeTerraceAwnings(scene,eastProof.sampleEast):null;
if(eastForgeTerraceAwnings)window.eastForgeTerraceAwningsReview=(p,on,aim=null)=>{
 eastForgeTerraceAwnings.toggle(on);
 if(!aim)return window.shardbreakEastRoadReveal(p);
 eastRoadWatercatchRunnels.time(p*20);dynamicEastWater?.time(p*20);
 const f=shardbreakRoadReveal.shot(p);return wardView("east-forge-terrace",f.eye,aim,f.fov);
};
const eastIronwashWorkstations=eastForgeTerraceAwnings&&opt.has("east-ironwash-working-stations")?
 buildEastIronwashWorkstations(scene,eastProof.sampleEast,eastForgeTerraceAwnings.receipt.fittedWorkingCourts):null;
if(eastIronwashWorkstations)window.eastIronwashWorkstationReview=(p,on,aim)=>{
 eastIronwashWorkstations.toggle(on);return window.eastForgeTerraceAwningsReview(p,true,aim);
};
const shardbreakIronwashCliff=eastForgeTerraceAwnings&&opt.has("shardbreak-ironwashed-cliff")?
 ironwashShardbreakCliff(scene):null;
if(shardbreakIronwashCliff)window.shardbreakIronwashCliffReview=(p,on,aim)=>{
 shardbreakIronwashCliff.toggle(on);
 return window.eastForgeTerraceAwningsReview(p,true,aim);
};
if(shardbreakIronwashCliff&&shardbreakWideLight&&opt.has("shardbreak-light-studies"))window.shardbreakCliffLightStudy=(p,treatment,aim=null)=>{
 if(!['long-shadow','weather-break','copper-morning'].includes(treatment))throw Error('Unknown East light study');
 shardbreakWideLight.setTreatment(treatment);
 return window.shardbreakIronwashCliffReview(p,true,aim);
};
if(shardbreakIronwashCliff&&shardbreakWideLight&&opt.has("shardbreak-copper-morning"))shardbreakWideLight.setTreatment("copper-morning");
if(westShardbreakTour&&shardbreakWideLight&&opt.has("cross-zone-west-shadows")){
 crossZoneShadowAtlas=useCrossZoneShadowAtlas(sun,renderer,shardbreakWideLight);
 window.crossZoneWestShadowsReview=(t,on)=>{
  crossZoneShadowAtlas.toggle(on);
  const f=window.westToShardbreakTour(t);
  return {...f,westShadows:crossZoneShadowAtlas.receipt};
 };
}
const northStableFieldServiceHouses=stableThresholdSaddleGate&&opt.has("stable-north-field-service-houses")?
 buildNorthStableFieldServiceHouses(scene,base,floorY):null;
if(northStableFieldServiceHouses)window.northStableFieldServiceHousesReview=(eye,aim,on)=>{
 northStableFieldServiceHouses.toggle(on);return wardView("stable-service-houses",eye,aim,64);
};
const stableFieldWindbreak=northStableFieldServiceHouses&&opt.has("stable-field-windbreak")?
 buildStableFieldWindbreak(scene,base,floorY):null;
if(stableFieldWindbreak)window.stableFieldWindbreakReview=(eye,aim,on)=>{
 stableFieldWindbreak.toggle(on);return wardView("stable-field-windbreak",eye,aim,64);
};
const northPastureWatershed=stableFieldWindbreak&&opt.has("north-pasture-watershed")?
 buildNorthPastureWatershed(scene,base):null;
if(northPastureWatershed)window.northPastureWatershedReview=(eye,aim,on)=>{
 northPastureWatershed.toggle(on);return wardView("north-pasture-watershed",eye,aim,64);
};
const northStableThroughReveal=northPastureWatershed&&opt.has("north-stable-through-reveal")?
 makeNorthStableThroughReveal(scene,base,floorY):null;
if(northStableThroughReveal)window.northStableThroughReveal=t=>{
 const f=northStableThroughReveal.frame(t);
 return wardView(f.chapter,f.eye,f.aim,f.fov);
};
const northPaddockMeadowRibbons=northStableThroughReveal&&opt.has("north-paddock-meadow-ribbons")?
 buildNorthPaddockMeadowRibbons(scene,base,floorY):null;
if(northPaddockMeadowRibbons)window.northPaddockMeadowReview=(t,on)=>{
 northPaddockMeadowRibbons.toggle(on);northCourseGround.toggle(on);return window.northStableThroughReveal(t);
};
const ovalTimingGateSurrounds=northPaddockMeadowRibbons&&sweptNorthMeadow&&opt.has("north-oval-working-gates")?
 buildOvalTimingGateSurrounds(scene,base):null;
const northOvalSouthLeg=northPaddockMeadowRibbons&&sweptNorthMeadow&&opt.has("north-oval-south-leg")?
 makeNorthOvalSouthLeg(scene,base,floorY):null;
if(northOvalSouthLeg){
 // This joined presentation keeps its new distant watershed rather than
 // stacking two conflicting meshes in the same off-map foothill region.
 northCourseSawtooth.root.visible=false;
 const northLegLength=northStableThroughReveal.receipt.meters,ovalLegLength=northOvalSouthLeg.receipt.metres;
 const total=t=>Math.max(0,Math.min(1,t))*(northLegLength+ovalLegLength);
 window.northOvalSouthernReveal=t=>{
  const d=total(t),f=d<northLegLength?northStableThroughReveal.frame(d/northLegLength):northOvalSouthLeg.frame((d-northLegLength)/ovalLegLength);
  return wardView(f.chapter,f.eye,f.aim,f.fov);
 };
 window.northOvalLegReveal=t=>{
  const f=northOvalSouthLeg.frame(t);return wardView(f.chapter,f.eye,f.aim,f.fov);
 };
}
if(northOvalSouthLeg&&opt.has("north-riding-longlight")){
 northRidingLight=setNorthRidingLight(scene,sun,renderer);
 window.northRidingLightReview=(t,on)=>{
  northRidingLight.toggle(on);return window.northOvalSouthernReveal(t);
 };
}
if(ovalTimingGateSurrounds)window.ovalTimingGateSurroundsReview=(eye,aim,on)=>{
 ovalTimingGateSurrounds.toggle(on);northRidingLight?.invalidate();return wardView("oval-timing-surrounds",eye,aim,64);
};
const guildStreetLimePlaster=guildRebuiltShopfronts&&opt.has("guild-lime-wall-dressing")?dressGuildStreetLimePlaster(scene):null;
if(guildStreetLimePlaster)window.guildStreetLimeReview=(seat,on)=>{
 guildStreetLimePlaster.toggle(on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const views={arrival:[[-119.75,2.14,.44],[-106.34,5.86,-7.16]],guild:[[-82.96,1.89,-1.08],[-67.97,5.71,-7.25]],
  smith:[[-74.20,2.25,.51],[-63.78,6.45,7.06]],axis:[[-78.16,1.87,.40],[-49.24,5.75,.37]]};
 const q=views[seat];if(!q)throw Error("Unknown Guild plaster camera "+seat);
 return {...wardView(seat,q[0],q[1],66),guildWalls:guildStreetLimePlaster.receipt};
};
const mainStreetOpenTrades=opt.has("main-street-open-trades")?
 scene.getObjectByName('Main Street lease lots: dressed approaches, different roof frames')?.userData.openTrades:null;
if(mainStreetOpenTrades&&civicOpenMarket&&serviceBoardFronts)window.civicMarketWorkingReview=(seat)=>{
 const views={civicArrival:[[-58.76,1.83,.42],[-36.74,2.42,.98]],
  civicStall:[[-36.91,2.61,6.27],[-24.07,1.36,4.80]],
  bulletin:[[-35.2,1.72,6.57],[-41.75,2.36,18.1]]};
 const q=views[seat];if(!q)throw Error("Unknown Civic market camera "+seat);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 return {...wardView(seat,q[0],q[1],65),market:{
  originalColliders:civicOpenMarket.originalPlansAndCollidersUnchanged,
  stalls:civicOpenMarket.plots.map(x=>x.id),boards:serviceBoardFronts.receipt.map(x=>x.name),
  retainedLabels:civicOpenMarket.labelsAndNoticeTrianglesRetained
 }};
};
if(mainStreetOpenTrades)window.mainStreetOpenTradesReview=(seat,on)=>{
 const views={mercer:[[-83.34,1.73,-.89],[-85.91,1.96,-6.00],62],
   joinery:[[-78.52,1.76,.13],[-78.24,1.78,6.00],64],
   weigh:[[-106.32,1.94,-.50],[-108.14,1.71,6.00],64],
   travel:[[-99.0,1.79,-.30],[-77.1,3.12,3.39],63]};
 const r=views[seat];if(!r)throw Error("Unknown Main Street shop camera "+seat);
 mainStreetOpenTrades.toggle(!!on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 return {...wardView(seat,r[0],r[1],r[2]),openTrades:mainStreetOpenTrades.receipt};
};
const gardenSquareStone=opt.has("civic-garden-square")?dressGuildCivicStoneCarpet(scene,floorY):null;
if(civicMaturePlanes&&gardenSquareStone)window.civicGardenSquareReview=(seat,mode)=>{
 const views={walkWest:[[-61.05,1.81,.65],[-32.34,4.27,.57],65],
  courts:[[-53.9,5.45,12.19],[-34.77,4.26,-.06],65],
  nearBeacon:[[-36.91,2.61,6.27],[-24.07,1.36,4.80],65],
  easternBack:[[-25.8,2.04,.96],[-53.43,4.37,.35],70]};
 const q=views[seat];if(!q)throw Error("Unknown garden square camera "+seat);
 const trees=mode==='courts'||mode==='both',paving=mode==='stone'||mode==='both';
 civicCourtPlanes.toggle(false);civicMaturePlanes.toggle(trees);gardenSquareStone.toggle(paving);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 return {...wardView(seat,q[0],q[1],q[2]),squareArt:{
   coveredTrees:civicMaturePlanes.receipt,stone: gardenSquareStone.receipt
 }};
};
if(westArrivalProof?.entry&&arrivalExchangeCanopies&&opt.has("west-arrival-trade-precinct"))window.westGateTradePrecinctReview=(seat)=>{
 const views={threshold:[[-125.70,1.83,.65],[-109.63,2.4,-4.38],64],
   warehouse:[[-114.28,1.78,-.44],[-115.06,2.88,-7.35],65],
   acrossTown:[[-118.17,9.78,3.6],[-67.5,8.34,-3.74],66],
   roofDock:[[-125.31,13.4,-1.25],[-114.14,12.55,-18.33],67]};
 const q=views[seat];if(!q)throw Error("Unknown West Gate trade seat");
 return {...wardView(seat,q[0],q[1],q[2]),door:westArrivalProof.entry,canopies:arrivalExchangeCanopies,
  originalRoutes:joinedProof?.totalSamples,missingRoutes:joinedProof?.missing};
};
const watercourtRangeReveal=rangeQuayWoodedAvenue&&opt.has('watercourt-range-reveal')?
 composeWatercourtRangeReveal(rangeExercisePromenade??planRangeGateToExerciseGrounds(scene,base,floorY),floorY):null;
if(watercourtRangeReveal)window.watercourtRangeReveal=(t)=>{
 const p=watercourtRangeReveal.frame(t);
 return {...wardView("Watercourt to South Range continuous scene camera",p.eye,p.aim,p.fov),
  ...p,path:watercourtRangeReveal.receipt,originalRoutes:joinedProof?.totalSamples,missingRoutes:joinedProof?.missing};
};
const rangeQuayWoodedOverlook=watercourtRangeReveal&&rangeCoppiceSkyline&&opt.has('range-quay-wooded-overlook')?
 buildRangeBermCrownWoods(scene,base):null;
if(opt.has('range-quay-wooded-overlook')&&!rangeQuayWoodedOverlook)throw Error('Incomplete original Range hillside');
if(rangeQuayWoodedOverlook)window.rangeSpringFinishReview=(seat,on)=>{
 const ends={meadow:.68,foothill:.92,base:1};
 const t=ends[seat];if(t===undefined)throw Error('Unknown southern wooded overlook seat');
 rangeQuayWoodedOverlook.toggle(on);
 const f=watercourtRangeReveal.frame(t),frame=wardView(seat,f.eye,f.aim,f.fov);
 return {...frame,wooded:rangeQuayWoodedOverlook.receipt,nativeRoutes:joinedProof?.totalSamples,missing:joinedProof?.missing};
};
if(watercourtRangeReveal){
 let rangeFootpath=null;
 window.mountWatercourtRangeFootpath=()=>{
  if(rangeFootpath)return rangeFootpath.proof;
  const ex=rangeFootpathExperience(watercourtRangeReveal,floorY,findRangeFootpathOccupancy(scene,base));
  const experience={...ex,onStop:null,adaptiveTime:true,renderOnlyWhenMoved:true};
  let rendered=0;
  const player=mountWatercourtWalk({floorY,experience,render:(eye,aim)=>{
   renderer.shadowMap.autoUpdate=false;
   if(rendered++%18===0)renderer.shadowMap.needsUpdate=true;
   return wardView("Player walk from the Watercourt",eye,aim,62);
  }});
  rangeFootpath={getState:player.getState,placement:player.placement,proof:ex.receipt};
  window.watercourtRangePlayer=rangeFootpath;
  return ex.receipt;
 };
 if(opt.has('watercourt-range-play'))window.mountWatercourtRangeFootpath();
}
const civicSurveyBridge=mainStreet&&opt.has('civic-survey-bridge')?buildCivicSurveyBridge(scene):null;
if(civicSurveyBridge)window.civicSurveyBridgeReview=(seat,on)=>{
 civicSurveyBridge.toggle(on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 const p={
  arrival:[[-107.4,1.78,.47],[-75.8,6.34,.82],64],
  under:[[-89.42,1.78,.55],[-80.22,5.21,.05],68],
  departure:[[-68.82,1.81,-.45],[-86.24,5.11,.26],66],
  skyline:[[-99.84,15.3,-3.18],[-77.64,10.3,.32],62]};
 const v=p[seat];if(!v)throw Error('Unknown survey bridge perspective');
 return {...wardView(seat,v[0],v[1],v[2]),bridge:civicSurveyBridge.receipt,
  originalRoutes:joinedProof?.totalSamples,missingRoutes:joinedProof?.missing};
};
const guildArrivalCourts=civicSurveyBridge&&opt.has('guild-arrival-courtyards')?buildGuildArrivalCourtyards(scene,base,floorY):null;
if(guildArrivalCourts)window.guildArrivalCourtyardsReview=(seat,on)=>{
 const p={
  procession:[[-109.0,1.83,.28],[-87.5,3.63,.21],72],
  exchange:[[-105.6,1.91,-4.9],[-97.8,1.97,-11.56],65],
  scales:[[-105.0,1.92,5.14],[-96.8,2.16,11.97],65],
  overview:[[-113.0,11.82,-.21],[-91.8,3.38,.53],67]};
 const q=p[seat];if(!q)throw Error("Unknown guild arrival court view");
 guildArrivalCourts.toggle(on);
 (crossZoneShadowAtlas??shardbreakWideLight)?.invalidate();
 return {...wardView(seat,q[0],q[1],q[2]),courts:guildArrivalCourts.receipt,
  originalRoutes:joinedProof?.totalSamples,missingRoutes:joinedProof?.missing};
};
window.reviewReceipt=()=>({...(eastIronwashWorkstations?{eastIronwashWorkstations:eastIronwashWorkstations.receipt}:{}),...(shardbreakIronwashCliff?{shardbreakIronwashCliff:shardbreakIronwashCliff.receipt}:{}),...(eastForgeTerraceAwnings?{eastForgeTerraceAwnings:eastForgeTerraceAwnings.receipt}:{}),...(westJunctionAfterRain?{westJunctionAfterRain:westJunctionAfterRain.receipt}:{}),...(westJunctionVapour?{westJunctionWorkingVapour:westJunctionVapour.receipt}:{}),...(westJunctionCopperReveal?{westJunctionCopperReveal:westJunctionCopperReveal.receipt}:{}),...(westJunctionStandingSeams?{westJunctionStandingSeams:westJunctionStandingSeams.receipt}:{}),...(westJunctionFlumeWheel?{westJunctionFlumeWheel:westJunctionFlumeWheel.receipt}:{}),...(rangeBermCrownWoods?{rangeBermCrownWoods:rangeBermCrownWoods.receipt}:{}),...(rangeWaterlineWalk?{rangeWaterlineWalk:rangeWaterlineWalk.receipt}:{}),...(rangeCatchwaterBankGardens?{rangeCatchwaterBankGardens:rangeCatchwaterBankGardens.receipt}:{}),...(rangeSpringAqueduct?{rangeSpringAqueduct:rangeSpringAqueduct.receipt}:{}),...(rangeStoneCatchwaters?{rangeStoneCatchwaters:rangeStoneCatchwaters.receipt}:{}),...(ovalTimingGateSurrounds?{ovalTimingGateSurrounds:ovalTimingGateSurrounds.receipt}:{}),...(northRidingLight?{northRidingLight:northRidingLight.receipt}:{}),...(northOvalSouthLeg?{northOvalSouthLeg:northOvalSouthLeg.receipt}:{}),...(northPaddockMeadowRibbons?{northPaddockMeadowRibbons:northPaddockMeadowRibbons.receipt}:{}),...(northStableThroughReveal?{northStableThroughReveal:northStableThroughReveal.receipt}:{}),...(northPastureWatershed?{northPastureWatershed:northPastureWatershed.receipt}:{}),...(stableFieldWindbreak?{stableFieldWindbreak:stableFieldWindbreak.receipt}:{}),...(northStableFieldServiceHouses?{northStableFieldServiceHouses:northStableFieldServiceHouses.receipt}:{}),...(stableThresholdSaddleGate?{stableThresholdSaddleGate:stableThresholdSaddleGate.receipt}:{}),...(parkNurseryBackGardenWoods?{parkNurseryBackGardenWoods:parkNurseryBackGardenWoods.receipt}:{}),...(parkNurseryShelterCourts?{parkNurseryShelterCourts:parkNurseryShelterCourts.receipt}:{}),...(eastRoadWatercatchRunnels?{eastRoadWatercatchRunnels:eastRoadWatercatchRunnels.receipt}:{}),...(shardbreakGalleryHoods?{shardbreakGalleryHoods:shardbreakGalleryHoods.receipt}:{}),...(braidedWeirMasonry?{braidedWeirMasonry:braidedWeirMasonry.receipt}:{}),...(eastRoadCoppiceCanopy?{eastRoadCoppiceCanopy:eastRoadCoppiceCanopy.receipt}:{}),...(eastRoadShoulderStonework?{eastRoadShoulderStonework:{rows:eastRoadShoulderStonework.rows,looks:eastRoadShoulderStonework.looks,nativeRoadUnchanged:true,addedColliders:0}}:{}),...(eastRoadCoppiceCanopy?{eastRoadCoppiceCanopy:eastRoadCoppiceCanopy.receipt}:{}),...(civicRevealLight?{civicRevealDirectionalLight:civicRevealLight.receipt}:{}),...(watercourseHangingGardens?{watercourseHangingGardens:watercourseHangingGardens.receipt}:{}),...(civicRooflineSwifts?{civicRooflineSwifts:civicRooflineSwifts.receipt}:{}),...(civicAvenueMaterials?{civicAvenueMaterials:civicAvenueMaterials.receipt}:{}),...(mainStreetLoomPalette?{mainStreetLoomPalette:mainStreetLoomPalette.receipt}:{}),...(mainStreetRoofLanterns?{mainStreetRoofLanterns:mainStreetRoofLanterns.receipt}:{}),...(rangeWayfarerPavilions?{rangeWayfarerPavilions:rangeWayfarerPavilions.receipt}:{}),...(wardAwningWind?{wardAwningWind:wardAwningWind.receipt}:{}),...(rangeTerracedCommons?{rangeTerracedCommons:rangeTerracedCommons.receipt}:{}),...(rangeCanopyBeds?{rangeCanopyBeds:rangeCanopyBeds.receipt}:{}),...(rangePromenadeLandscape?{rangePromenadeLandscape:rangePromenadeLandscape.receipt}:{}),...(dynamicEastWater?{dynamicEastWater:dynamicEastWater.receipt}:{}),...(rangeExercisePromenade?{rangeExercisePromenade:rangeExercisePromenade.receipt}:{}),...(westReservoirWoods?{westReservoirWoods:westReservoirWoods.receipt}:{}),...(parkLivingNursery?{parkLivingNursery:parkLivingNursery.receipt}:{}),...(shardbreakCliffFinish?{shardbreakCliffFinish:shardbreakCliffFinish.receipt}:{}),...(eastGrownFloor?{eastGrownFloor:eastGrownFloor.receipt}:{}),...(sweptNorthMeadow?{sweptNorthMeadow:sweptNorthMeadow.receipt}:{}),...(northOvalClearGround?{northOvalClearGround:northOvalClearGround.receipt}:{}),...(northOvalTurfAndHardwood?{northOvalTurfAndHardwood:northOvalTurfAndHardwood.receipt}:{}),...(stableCurtainFrontages?{stableCurtainFrontages:stableCurtainFrontages.receipt}:{}),...(parkGardenThroughWalk?{parkGardenThroughWalk:parkGardenThroughWalk.receipt}:{}),...(northOvalInfield?{northOvalInfield:northOvalInfield.receipt}:{}),...(stableWorkingLane&&stableWorkingVerge?{stableWorkingLane:{lane:stableWorkingLane.receipt,verge:stableWorkingVerge.receipt}}:{}),...(shardbreakWideLight?{shardbreakWideCompositionLight:shardbreakWideLight.receipt}:{}),...(shardbreakRoadReveal?{shardbreakEastRoadReveal:shardbreakRoadReveal.receipt}:{}),...(eastIronwash?{eastIronwash:eastIronwash.receipt}:{}),...(shardbreakKeeperSwitchbacks?{shardbreakKeeperSwitchbacks:shardbreakKeeperSwitchbacks.receipt}:{}),...(eastContinuousWatershed?{eastContinuousWatershed:eastContinuousWatershed.receipt}:{}),...(shardbreakRockPockets?{shardbreakRockPockets:shardbreakRockPockets.receipt}:{}),...(shardbreakLayeredAir?{shardbreakLayeredAir:shardbreakLayeredAir.receipt}:{}),...(shardbreakRidgeHamlet?{shardbreakRidgeHamlet:shardbreakRidgeHamlet.receipt}:{}),...(westJunctionPlayer?{westJunctionPlayer:westJunctionPlayer.proof}:{}),...(westJunctionLiftWorks&&linkedWestTower?{westJunctionLiftWorks:{lift:westJunctionLiftWorks.receipt,lookout:linkedWestTower.receipt}}:{}),...(westJunctionCollectors&&westJunctionClearSedges?{westJunctionCollectors:{collectors:westJunctionCollectors.receipt,clearSedges:westJunctionClearSedges.receipt}}:{}),...(westJunctionWalk?{westJunctionApproach:{paving:westJunctionApproachFabric.receipt,planting:westJunctionShelterbelt.receipt,walk:westJunctionWalk.receipt}}:{}),...(westJunctionServiceGround?{westJunctionServiceGround:westJunctionServiceGround.receipt}:{}),...(westJunctionPressureYards?{westJunctionPressureYards:westJunctionPressureYards.receipt}:{}),...(parkOrchardProcession?{parkOrchardProcession:parkOrchardProcession.receipt}:{}),...(hoverYardSpectatorCourts?{hoverYardSpectatorCourts:hoverYardSpectatorCourts.receipt}:{}),...(hoverYardEastWorklanes?{hoverYardEastWorklanes:hoverYardEastWorklanes.receipt}:{}),...(parkRainGlass?{parkRainGlass:parkRainGlass.receipt}:{}),...(parkPropagationYards?{parkPropagationYards:parkPropagationYards.receipt}:{}),...(rangeCoppiceSkyline?{rangeCoppiceSkyline:rangeCoppiceSkyline.receipt}:{}),...(rangeLanternSoffit?{rangeLanternSoffit:rangeLanternSoffit.receipt}:{}),...(stablePastureSightlines?{stablePastureSightlines:stablePastureSightlines.receipt}:{}),...(rangeWindbreakElms?{rangeWindbreakElms:rangeWindbreakElms.receipt}:{}),...(shardbreakKeepersStairs?{shardbreakKeepersStairs:shardbreakKeepersStairs.receipt}:{}),...(shardbreakDolomite?{shardbreakDolomite:shardbreakDolomite.receipt}:{}),...(harvestTerraces?{harvestTerraces:harvestTerraces.receipt}:{}),...(roundedVergePlanting?{roundedVergePlanting:roundedVergePlanting.receipt}:{}),...(stableDressedThresholdPiers?{stableDressedThresholdPiers:stableDressedThresholdPiers.receipt}:{}),...(stablePaddockGroundcloth?{stablePaddockGroundcloth:stablePaddockGroundcloth.receipt}:{}),...(stableFieldCommons?{stableFieldCommons:stableFieldCommons.receipt}:{}),...(westCivicWatercourse?{westCivicWatercourse:westCivicWatercourse.proof}:{}),...(civicArmillaryBeacon?{civicArmillaryBeacon:civicArmillaryBeacon.receipt}:{}),...(watercourtKeepersCeramics?{watercourtKeepersCeramics:watercourtKeepersCeramics.receipt}:{}),...(basinWideWeatherSky?{basinWideWeatherSky:basinWideWeatherSky.receipt}:{}),...(shardbreakCrestAndSaddle?{shardbreakCrestAndSaddle:shardbreakCrestAndSaddle.receipt}:{}),...(watercourtBankGardens?{watercourtBankGardens:watercourtBankGardens.receipt}:{}),...(eastValleyTerraceOrchards?{eastValleyTerraceOrchards:eastValleyTerraceOrchards.receipt}:{}),...(civicMeridianInlay?{civicMeridianInlay:civicMeridianInlay.receipt}:{}),...(civicGatehouseLanternRoofs?{civicGatehouseLanternRoofs:civicGatehouseLanternRoofs.receipt}:{}),...(civicCloudCeiling?{civicCloudCeiling:civicCloudCeiling.receipt}:{}),...(civicCourtPlanes?{civicCourtPlanes:civicCourtPlanes.receipt}:{}),...(civicBeaconCistern?{civicBeaconCistern:civicBeaconCistern.receipt}:{}),...(marketWorkingWindows?{marketWorkingWindows:marketWorkingWindows.receipt}:{}),...(civicCanopyCourts?{civicCanopyCourts:civicCanopyCourts.receipt}:{}),...(rangeTrialRails?{rangeTrialRails:rangeTrialRails.receipt}:{}),...(rangeTrialObserverGallery?{rangeTrialObserverGallery:rangeTrialObserverGallery.receipt}:{}),...(rangeGardenSeats?{rangeGardenSeats:rangeGardenSeats.receipt}:{}),...(rangeBermErosion?{rangeBermErosion:rangeBermErosion.receipt}:{}),...(rangeMeadowIslands?{rangeMeadowIslands:rangeMeadowIslands.receipt}:{}),...(parkConservatoryWorkingFloor?{parkConservatoryWorkingFloor:parkConservatoryWorkingFloor.receipt}:{}),...(parkFallowMeadow?{parkFallowMeadow:parkFallowMeadow.receipt}:{}),...(parkNurseryGardenRows?{parkNurseryGardenRows:parkNurseryGardenRows.receipt}:{}),...(parkPropagationBeds?{parkPropagationBeds:parkPropagationBeds.receipt}:{}),...(eastFurnaceServiceCourts?{eastFurnaceServiceCourts:eastFurnaceServiceCourts.receipt}:{}),...(eastRoadLaminatedStone?{eastRoadLaminatedStone:eastRoadLaminatedStone.receipt}:{}),...(northernOvalOverlooks?{northernOvalOverlooks:northernOvalOverlooks.receipt}:{}),...(northernCoppiceBands?{northernCoppiceBands:northernCoppiceBands.receipt}:{}),...(northernRidgeFirSprays?{northernRidgeFirSprays:northernRidgeFirSprays.receipt}:{}),...(shardbreakRunnelPlants?{shardbreakRunnelPlants:shardbreakRunnelPlants.receipt}:{}),...(shardbreakEscarpmentRelief?{shardbreakEscarpmentRelief:shardbreakEscarpmentRelief.receipt}:{}),...(braidedWeirChannel?{braidedWeirChannel:braidedWeirChannel.receipt}:{}),...(shardbreakSpillAprons?{shardbreakSpillAprons:shardbreakSpillAprons.receipt}:{}),...(westJunctionSedges?{westJunctionSedges:westJunctionSedges.receipt}:{}),...(junctionCrosslight?{junctionCrosslight:junctionCrosslight.receipt}:{}),...(junctionDeckBearings?{junctionDeckBearings:junctionDeckBearings.receipt}:{}),...(junctionLiftHeadhouse?{junctionLiftHeadhouse:junctionLiftHeadhouse.receipt}:{}),...(westJunctionCatchment?{westJunctionCatchment:westJunctionCatchment.receipt}:{}),...(westReservoirRavine?{westReservoirRavine:westReservoirRavine.receipt}:{}),...(northRidgeLithology?{northRidgeLithology:northRidgeLithology.receipt}:{}),...(westReservoirFootslopes?{westReservoirFootslopes:westReservoirFootslopes.receipt}:{}),...(junctionRoofWeatherdeck?{junctionRoofWeatherdeck:junctionRoofWeatherdeck.receipt}:{}),...(junctionReservoirApron?{junctionReservoirApron:junctionReservoirApron.receipt}:{}),...(junctionBridgeTrusses?{junctionBridgeTrusses:junctionBridgeTrusses.receipt}:{}),...(junctionTankFabric?{junctionTankFabric:junctionTankFabric.receipt}:{}),...(westTowerCrown?{westTowerCrown:westTowerCrown.receipt}:{}),...(northernRidingMeadow?{northernRidingMeadow:northernRidingMeadow.receipt}:{}),...(northCourseSawtooth?{northCourseSawtooth:northCourseSawtooth.receipt}:{}),...(moversCourseMaterials?{moversCourseMaterials:moversCourseMaterials.receipt}:{}),...(paddockOakCrowns?{paddockOakCrowns:paddockOakCrowns.receipt}:{}),...(northCourseGround?{northCourseGround:northCourseGround.receipt}:{}),...(northCourseStartHall?{northCourseStartHall:northCourseStartHall.receipt}:{}),...(rangeTrialVerge?{rangeTrialVerge:rangeTrialVerge.receipt}:{}),...(zoneMorningAir?{zoneMorningAir:zoneMorningAir.receipt}:{}),...(stablePaddockThreshold?{stablePaddockThreshold:stablePaddockThreshold.receipt}:{}),...(rangeTrialFabric?{rangeTrialFabric:rangeTrialFabric.receipt}:{}),...(northPastureFabric?{northPastureFabric:northPastureFabric.receipt}:{}),...(rangeEasternFolds?{rangeEasternFolds:rangeEasternFolds.receipt}:{}),...(rangeLandingStoneSpread?{rangeLandingStoneSpread:rangeLandingStoneSpread.receipt}:{}),...(rangeSouthEscarpment?{rangeSouthEscarpment:rangeSouthEscarpment.receipt}:{}),...(rangeRainGardens?{rangeRainGardens:rangeRainGardens.receipt}:{}),...(hoverYardSurface?{hoverYardSurface:hoverYardSurface.receipt}:{}),...(parkLaunchWallFacing?{parkLaunchWallFacing:parkLaunchWallFacing.receipt}:{}),...(parkOrchardWindbreak?{parkOrchardWindbreak}:{}),...(parkMeadowBasin?{parkMeadowBasin}:{}),...(parkConservatory?{parkConservatory}:{}),...(eastEdgePlanting?{eastEdgePlanting}:{}),...(shardbreakPass?{shardbreakPass:shardbreakPass.receipt}:{}),...(weatherLook?{shardbreakWeather:weatherLook.receipt}:{}),...(eastWaterArch?{eastWaterArch}:{}),...(cliffCistern?{cliffCistern}:{}),...(guildMarketStreet?{guildMarketStreet}:{}),...(pumpWorkroom?{pumpWorkroom:pumpWorkroom.receipt}:{}),...(basinCatchment?{basinCatchment}:{}),...(workingWatercourt?{workingWatercourt:workingWatercourt.receipt}:{}),...(marketBasin?{marketBasin}:{}),...(arrivalExchangeCanopies?{arrivalExchangeCanopies}:{}),...(gatePavedLandings?{gatePavedLandings}:{}),...(workingFrontHoods?{workingFrontHoods}:{}),...(gateHorizonGroves?{gateHorizonGroves}:{}),...(marketStreetSails?{marketStreetSails}:{}),...(gateWorkyardRoofs?{gateWorkyardRoofs}:{}),...(northBackLaneJoin?{northBackLaneJoin}:{}),...(newSouthBlindTurn?{newSouthBlindTurn}:{}),...(waterworksApron?{waterworksApron}:{}),...(serviceCornerPier?{serviceCornerPier}:{}),...(craftCourt?{craftCourt}:{}),...(eastYardEaves?{eastYardEaves,eastShoulderDrains}:{}),...(rangeCourtStonework?{rangeCourtStonework}:{}),...(parkGateBanks?{parkGateBanks}:{}),...(crossLanePumpWorks?{crossLanePumpWorks}:{}),...(northwestCurtainApron?{northwestCurtainApron}:{}),...(westMarketCarriageway?{westMarketCarriageway}:{}),...(marketFrontageShelves?{marketFrontageShelves}:{}),...(stableEastPassage?{stableEastPassage}:{}),...(gateRoadReaches?{gateRoadReaches}:{}),...(gateFoothillFolds?{gateFoothillFolds}:{}),...(townStreetStitches?{townStreetStitches}:{}),...(eastWoodlandVerge?{eastWoodlandVerge,eastWoodlandRoad}:{}),...(moversDispatchFeet?{moversDispatchFeet,moversDispatchRoad}:{}),...(stableLaneLoft?{stableLaneLoft,stablePasture}:{}),...(civicOpenMarket?{civicOpenMarket}:{}),...(rangeLandingStructures?{rangeLandingStructures,rangeLandingSurface}:{}),...(marketCivicAxis?{marketCivicAxis}:{}),...(approachCuttings?{approachCuttings}:{}),...(rangeCivicFabric?{rangeCivicFabric}:{}),...(gateLandingSilhouettes?{gateLandingSilhouettes}:{}),...(alleyWorkEdges?{alleyWorkEdges}:{}),...(weighDyeReturns?{weighDyeReturns}:{}),...(marketGardenCorners?{marketGardenCorners}:{}),...(workingCornerVaults?{workingCornerVaults}:{}),...(gateRainBanks?{gateRainBanks}:{}),...(parkGroveFarrierRoof?{parkGroveFarrierRoof}:{}),...(crossAndParkStonework?{crossAndParkStonework}:{}),...(seatedWorkStreets?{seatedWorkStreets}:{}),...(cornerWorkEdges?{cornerWorkEdges}:{}),...(mercersCutthrough?{mercersCutthrough}:{}),...(tradeRouteLandmarks?{tradeRouteLandmarks}:{}),...(streetWeatherRooms?{streetWeatherRooms}:{}),...(gateApproachFabric?{gateApproachFabric}:{}),...(parkSouthArcade?{parkSouthArcade}:{}),...(clothCourtGround?{clothCourtGround}:{}),...(marketStreetSaddles?{marketStreetSaddles}:{}),...(guildRoofHall?{guildRoofHall}:{}),...(marketEastWorkrooms?{marketEastWorkrooms}:{}),...(cornerShellMeshes?{cornerShellMeshes}:{}),...(crossLaneSaddle?{crossLaneSaddle}:{}),...(northwestCourt?{northwestCourt}:{}),...(stableCartway?{stableCartway}:{}),...(mainPaving?{mainPaving}:{}),...(marketCornerBearings?{marketCornerBearings}:{}),...(civicCourtBounce?{civicCourtBounce}:{}),...(curtainBatteredToes?{curtainBatteredToes}:{}),...(stablePaddock?{stablePaddock}:{}),...(rookUpperStreet?{rookUpperStreet}:{}),...(northAlleyEastBearings?{northAlleyEastBearings}:{}),...(northAlleyCistern?{northAlleyCistern}:{}),...(northAlleyJoiners?{northAlleyJoiners}:{}),...(northCourtGranary?{northCourtGranary}:{}),...(parkCurtainLandings?{parkCurtainLandings}:{}),...(moversExteriorFootings?{moversExteriorFootings}:{}),...(tradeWeatherShelters?{tradeWeatherShelters}:{}),...(skyLitGlazing?{skyLitGlazing}:{}),...(continuousFooting?{continuousFooting}:{}),...(coachCourt?{coachCourt}:{}),...(plantedApproaches?{plantedApproaches}:{}),...(workingStreetJoins?{workingStreetJoins}:{}),...(marketServiceElevations?{marketServiceElevations}:{}),...(townSurfaceFabric?{townSurfaceFabric}:{}),bounds:[b0.min.toArray(),b0.max.toArray()],footprints,approaches:caseProof,frontages:frontageProof,civic:plazaProof,envelopes:envelopeProof,landscape:landscapeProof,westOutworks,westRidgeHorizon,westRoadShoulders,moversDeliveryRunoff,moversPiers,rangeMoversGround,...(bearings?{bearings}:{}),...(southernGateFabric?{southernGateFabric}:{}),...(streetJunctionGround?{streetJunctionGround}:{}),weighHouseLane,quarryMargins,gateLinks:gateLinkProof,wallFinish,roofline:rooflineProof,returns:streetReturnProof,stableCourt:stableCourtProof,parkLawns:parkLawnsProof,housingCorners:housingProof,curtainWalls:curtainProof,streetFabric:fabricProof,innerCourts:courtProof,residentialRoofs:profileProof,thresholds:thresholdProof,plazaShelters:sheltersProof,gateJambs:jambsProof,eastOutside:eastProof?.receipt??null,recessedBays:recessProof,courtTrees:pocketProof,districtPlaster:plasterProof,yardFronts:yardFrontsProof,vergeTerraces:vergeTerraceProof,wallSupports:supportsProof,exteriorAprons:apronsProof,moversPorches:moversPorchesProof,perimeterHouses:perimeterHouseProof,serviceSetts:serviceSettProof,blockStudy:blockStudyProof,parkGate:parkGateProof,parkThreshold:parkCrown,moversYard,watercourt,rebuiltStable,mainStreet,civicGatehouses,westArrivalProof,northwestProof,civicSquare,marketRoofs,...(southCrossYardPaving?{southCrossYardPaving}:{}),...(ropeWheelwrightBeds?{ropeWheelwrightBeds}:{}),...(southCrossWashCourt?{southCrossWashCourt}:{}),marketLaneReturns,marketLaneFloor,northReturnShoulders,leaseWorkCourts,rangeVergeProof,courtLinks,southCrossProof,moversTrade,curtainHouses,wallDrains,wallWalk,northServiceHouses,northYardFloor,marketHouseReturns,rangeGateThroat,marketAprons,southWardHouses,southWardLane,parkSideCourt,rangeYardHouse,serviceBoardBacks,eastShoulders,parkGateVault,stableGateCanopy,rangeFootways,moversRoadmouth,tinkerEastReturn,armsEastReturn,...(marketWorkingLofts?{marketWorkingLofts}:{}),serviceSills,serviceBoardFronts,civicLanterns,marketCrossCourts,streetWallFootings,rangeWayfinding,rangeShrubForms,rangeShadeGrove,rangeGardenFloor,rangeBerm,parkMeadowVerges,rangeBermFootway,northLaneCorner,southExchangeFootways,exchangeSouthStreetJoin,joineryWorkApron,townStreetLinks,westCarriageway,stableCornerSaddles,rangeCartSaddle,northDrainCourt,armoryLoadingCourt,sailhouseSills,rangeGateShoulderJoins,parkLoggiaApron,armoryCourtLinks,westScrambleStrata,civicObeliskWorks,innerFronts,pumpNorthFootway,eastRoadSeam,eastGateVerges,eastThresholdSetts,eastGateMasonry,moversReturnSetts,wardCourts,townContactLight:townContact?.receipt??null,joinedProof,blockAnchors:anchorProof,wardLighting,routeVisualReview:routeProof?.receipts??null,source:'Exact tracked South Ward review'});
const cornerShellMeshes=marketLaneReturns?.corners?clipArmsNativeCorner({base,tag:findSourceLot,shape:mainStreetCorner(2,townLots[1])}):0;
if(joinedWalk&&opt.has('stable-play')&&stableFieldCommons&&harvestTerraces){
 const experience=stableTrackExperience(floorY);
 const player=mountWatercourtWalk({floorY,experience,render:(eye,aim)=>wardView("north-stable-play",eye,aim,65)});
 window.stablePlayer=player;window.stableTrackProof=()=>experience.proof;
 wardView("north-stable-play",[-37.61,1.74,-112.7],[-34.91,2.62,-94.0],65);
}else if(westCivicWatercourse&&opt.has("civic-market-reveal")){
 window.westCivicWatercourseReview(0);
 if(opt.has("autoplay-reveal")){
  const t0=performance.now();
  const play=now=>{
   const t=Math.min(1,(now-t0)/19000);
   window.westCivicWatercourseReview(t);
   if(t<1)requestAnimationFrame(play);
  };
  requestAnimationFrame(play);
 }
}
else if(rangeExercisePromenade)window.rangeExercisePromenade(0);
else if(parkGardenThroughWalk&&opt.has("park-nursery-player")){
 const experience=parkGardenThroughWalk.walk({entry:opt.get("park-walk-entry")??"gate"});
 const player=mountWatercourtWalk({floorY,experience,render:(eye,aim)=>wardView("Park nursery player",eye,aim,65),
  tickWater:t=>parkLivingNursery?.at(t)});
 window.parkNurseryPlayer=player;
 window.parkNurseryPlayerProof=()=>experience.proof;
 window.parkNurseryPlayerFrame=()=>{
  const pose=player.placement(),state=player.getState();
  if(state.active)throw Error("Pause before capturing a measured Park player frame");
  return {...pose,state,...wardView("Park nursery player",pose.eye,pose.aim,65)};
 };
 window.parkNurseryPlayerFrame();
}
else if(parkGardenThroughWalk)window.parkGardenThroughWalk(opt.has("park-growing-court-reveal-active")?1/95:0);
else if(joinedWalk&&opt.has('park-orchard-play')&&parkOrchardProcession){
 const experience=parkOrchardProcession.experience;
 const p=mountWatercourtWalk({floorY,experience,render:(eye,aim)=>wardView("park-orchard-play",eye,aim,65)});
 window.parkOrchardPlayer=p;
 const o=experience.origin,alt=experience.surface(o.x,o.z)+1.7;
 wardView("park-orchard-play",[o.x,alt,o.z],[o.x+5*Math.sin(o.yaw),alt+.24,o.z+5*Math.cos(o.yaw)],65);
 }else if(westJunctionPlayer){
 const experience=westJunctionPlayer;
 const safety=document.createElement("style");
 safety.textContent=`[aria-label="West Junction walk controls"]{bottom:max(12px,env(safe-area-inset-bottom,12px)) !important}
 [aria-label="West Junction walk controls"]>div:first-child{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:2px}
 [aria-label="West Junction walk controls"] button{min-width:44px;min-height:44px}
 [aria-label="West Junction walk controls"] button:first-child{grid-column:1/-1}
 [aria-label="West Junction walk controls"] button[hidden]{display:none}`;
 document.head.append(safety);
 const player=mountWatercourtWalk({floorY,experience,render:(eye,aim)=>wardView("west-junction-player",eye,aim,65)});
 window.westJunctionPlayer=player;
 const place=player.placement();wardView("west-junction-player",place.eye,place.aim,65);
}else if(westJunctionAfterRain)window.westJunctionAfterRainReview(0,true);
else if(westJunctionWalk)window.westJunctionSceneWalk(0);
else if(westShardbreakTour&&opt.has("wildshard-through-town-play")){
 const allow=throughTownExperience(scene,floorY,eastProof.floorEast,westShardbreakTour.receipt,
  {watercourt:!!pumpWorkroom&&opt.has("journey-civic-watercourt-fork"),entry:opt.get("journey-start")??"west"});
 const player=mountWatercourtWalk({floorY,experience:allow,render:(eye,aim)=>wardView("Wildshard native walk",eye,aim,64),
  tickWater:t=>{wardAwningWind?.time(t);shardbreakSpillwayAir?.time(t);shardbreakSpillwayPools?.time(t);dynamicEastWater?.time(t);eastRoadWatercatchRunnels?.time(t);
   if(allow.proof.originalWatercourtFork){workingWatercourt?.setTime(t);pumpWorkroom?.tick(t);}}});
 const screenFit=document.createElement("style");
 screenFit.textContent='[aria-label="Walk across Wildshard controls"]{bottom:max(12px,env(safe-area-inset-bottom,12px))!important}[aria-label="Walk across Wildshard controls"] button{min-width:44px;min-height:44px}';
 document.head.append(screenFit);
 window.wildshardThroughTown=player;
 window.wildshardThroughTownProof=()=>allow.proof;
 window.wildshardThroughTownFrame=()=>{
  const state=player.getState(),pose=player.placement();
  if(state.active)throw Error("Pause the art walk before taking a synchronized proof frame");
  return {...pose,...wardView("Walk preview: current player camera",pose.eye,pose.aim,64),state};
 };
 window.wildshardThroughTownFrame();
}
else if(westShardbreakTour)window.westToShardbreakTour(0);
else if(civicEastApproach)window.civicEastApproachReview(0);
else if(shardbreakRoadReveal)window.shardbreakEastRoadReveal(0);
else if(shardbreakRidgeHamlet)window.shardbreakHamletReview("ridge-from-east-gate",true);
else if(northOvalInfield)window.northOvalInfieldReview("start-gate-beyond-the-fields",true);
else window.reviewAt('range-in');
if(joinedSurvey&&opt.has('review-controls'))mountTownWalkReview({reviewAt:window.reviewAt,walkTown:window.walkTown,joined:joinedWalk});
const northSouthGreenStreet=joinedWalk&&opt.has('north-south-green-street')?fitGreenStreet(scene,townLots,floorY):null;
const crossTownGalleryRoofs=northSouthGreenStreet&&opt.has('cross-town-gallery-roofs')?buildCrossTownGalleryRoofs(scene,townLots,floorY):null;
if(crossTownGalleryRoofs)window.crossTownGalleryReview=(t,on)=>{
 crossTownGalleryRoofs.toggle(on);
 const frame=window.northSouthGreenStreetReview(t,true);
 return {...frame,galleries:crossTownGalleryRoofs.receipt};
};
const crossTownRoadCourses=northSouthGreenStreet&&opt.has('cross-town-road-courses')?dressCrossTownRoadCourses(scene,northSouthGreenStreet.receipt):null;
if(crossTownRoadCourses)window.crossTownRoadCourseReview=(t,on)=>{
 crossTownRoadCourses.toggle(on);
 const frame=window.northSouthGreenStreetReview(t,true);
 return {...frame,course:crossTownRoadCourses.receipt};
};
if(northSouthGreenStreet&&opt.has('cross-town-oblique-light')){
 crossTownObliqueLight=composeCrossTownObliqueLight(scene,sun,renderer,northSouthGreenStreet.receipt.route);
 window.crossTownObliqueLightReview=(t,on)=>{
  crossTownObliqueLight.toggle(on,false);
  const frame=window.northSouthGreenStreetReview(t,true);
  return {...frame,light:crossTownObliqueLight.receipt};
 };
}
const crossTownWaterStops=northSouthGreenStreet&&opt.has('cross-town-water-stops')?buildCrossTownWaterStops(scene,townLots,floorY):null;
if(crossTownWaterStops)window.crossTownWaterStopsReview=(t,on)=>{
 crossTownWaterStops.toggle(on);
 if(crossTownObliqueLight)crossTownObliqueLight.toggle(true,on!==window.waterCourtLastVisibility);
 window.waterCourtLastVisibility=on;
 const frame=window.northSouthGreenStreetReview(t,true);
 return {...frame,courts:crossTownWaterStops.receipt};
};
const crossTownWarehouseFronts=northSouthGreenStreet&&opt.has('cross-town-warehouse-fronts')?rebuildCrossTownWarehouseFronts(scene,townLots,floorY):null;
let warehouseFrontVisibility=true;
if(crossTownWarehouseFronts)window.crossTownWarehouseReview=(t,on)=>{
 crossTownWarehouseFronts.toggle(on);
 crossTownObliqueLight?.toggle(true,on!==warehouseFrontVisibility);
 warehouseFrontVisibility=on;
 const frame=window.northSouthGreenStreetReview(t,true);
 return {...frame,fronts:crossTownWarehouseFronts.receipt};
};
const parkThresholdWillows=northSouthGreenStreet&&opt.has('park-threshold-willow-folds')?buildParkThresholdWillows(scene,base,floorY):null;
let parkWillowsWeatherVisibility=true;
if(parkThresholdWillows)window.parkThresholdWillowsReview=(t,on)=>{
 parkThresholdWillows.toggle(on);
 crossTownObliqueLight?.toggle(true,on!==parkWillowsWeatherVisibility);
 parkWillowsWeatherVisibility=on;
 const frame=window.northSouthGreenStreetReview(t,true);
 return {...frame,willows:parkThresholdWillows.receipt};
};
const parkMeadowShoulders=parkThresholdWillows&&opt.has('park-threshold-meadow-shoulders')?buildParkMeadowShoulders(scene,base,floorY,parkThresholdWillows.receipt):null;
let parkMeadowShoulderVisibility=true;
if(parkMeadowShoulders)window.parkMeadowShouldersReview=(t,on)=>{
 parkMeadowShoulders.toggle(on);
 crossTownObliqueLight?.toggle(true,on!==parkMeadowShoulderVisibility);
 parkMeadowShoulderVisibility=on;
 const frame=window.northSouthGreenStreetReview(t,true);
 return {...frame,meadow:parkMeadowShoulders.receipt};
};
const parkSouthWatershed=parkMeadowShoulders&&opt.has('park-southern-watershed-reveal')?buildParkSouthWatershed(scene,b0):null;
if(parkSouthWatershed)window.parkSouthWatershedReview=(t,on)=>{
 parkSouthWatershed.toggle(on);
 const frame=window.parkMeadowShouldersReview(t,true);
 return {...frame,horizon:parkSouthWatershed.receipt};
};
if(northSouthGreenStreet){
 window.northSouthGreenStreetReview=(t,on)=>{
  northSouthGreenStreet.toggle(on);
  const frame=window.walkTown('moversPark',t);
  return {...frame,greenStreet:northSouthGreenStreet.receipt};
 };
 window.northSouthGreenStreetReview(.065,true);
}
document.documentElement.dataset.ready='true';
if(livingWestTrades&&!opt.has('freeze-trades')){
 const start=performance.now();
 if(opt.has("west-living-walk"))window.advanceWestStreetTrades=now=>livingWestTrades.change(((now-start)/5600)%1);
 let previous=-Infinity;
 const animateWest=now=>{
  if(document.visibilityState==='visible'&&now-previous>=40&&!window.watercourtPlayer?.getState()?.active){
   livingWestTrades.change(((now-start)/5600)%1);
   renderReview();previous=now;
  }
  requestAnimationFrame(animateWest);
 };
 requestAnimationFrame(animateWest);
}

if(blockStudy&&opt.has('animate-ward')){
 const begin=performance.now();
 const tick=now=>{window.walkWard(Math.min(1.,(now-begin)/6500));if(now-begin<6500)requestAnimationFrame(tick);};
 requestAnimationFrame(tick);
}
