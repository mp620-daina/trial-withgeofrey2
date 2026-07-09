ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:32737").setExtent([485452.520989, 9250709.044534, 493056.230769, 9256714.601848]);
var wms_layers = [];

var format_schools_0 = new ol.format.GeoJSON();
var features_schools_0 = format_schools_0.readFeatures(json_schools_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32737'});
var jsonSource_schools_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_schools_0.addFeatures(features_schools_0);
var lyr_schools_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_schools_0, 
                style: style_schools_0,
                popuplayertitle: 'schools',
                interactive: true,
                title: '<img src="styles/legend/schools_0.png" /> schools'
            });
var format_repro_hospital_1 = new ol.format.GeoJSON();
var features_repro_hospital_1 = format_repro_hospital_1.readFeatures(json_repro_hospital_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32737'});
var jsonSource_repro_hospital_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_repro_hospital_1.addFeatures(features_repro_hospital_1);
var lyr_repro_hospital_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_repro_hospital_1, 
                style: style_repro_hospital_1,
                popuplayertitle: 'repro_hospital',
                interactive: true,
                title: '<img src="styles/legend/repro_hospital_1.png" /> repro_hospital'
            });
var format_markets_2 = new ol.format.GeoJSON();
var features_markets_2 = format_markets_2.readFeatures(json_markets_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32737'});
var jsonSource_markets_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_markets_2.addFeatures(features_markets_2);
var lyr_markets_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_markets_2, 
                style: style_markets_2,
                popuplayertitle: 'markets',
                interactive: true,
                title: '<img src="styles/legend/markets_2.png" /> markets'
            });
var lyr_DEM_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DEM<br />\
    <img src="styles/legend/DEM_3_0.png" /> 101.144<br />\
    <img src="styles/legend/DEM_3_1.png" /> 136.298<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DEM_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [4326318.378348, -752844.366031, 4328878.062420, -750836.019317]
        })
    });
var lyr_HILLSHADE_4 = new ol.layer.Image({
        opacity: 1,
        
    title: 'HILLSHADE<br />\
    <img src="styles/legend/HILLSHADE_4_0.png" /> 38<br />\
    <img src="styles/legend/HILLSHADE_4_1.png" /> 253<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/HILLSHADE_4.png",
            attributions: ' ',
            projection: 'EPSG:32737',
            alwaysInRange: true,
            imageExtent: [484968.414517, 9254188.333399, 487509.018787, 9256168.293751]
        })
    });
var lyr_ASP_5 = new ol.layer.Image({
        opacity: 1,
        
    title: 'ASP<br />\
    <img src="styles/legend/ASP_5_0.png" /> 0<br />\
    <img src="styles/legend/ASP_5_1.png" /> 359.989<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ASP_5.png",
            attributions: ' ',
            projection: 'EPSG:32737',
            alwaysInRange: true,
            imageExtent: [484968.414517, 9254188.333399, 487509.018787, 9256168.293751]
        })
    });
var lyr_DSM_6 = new ol.layer.Image({
        opacity: 1,
        
    title: 'DSM<br />\
    <img src="styles/legend/DSM_6_0.png" /> 100.753<br />\
    <img src="styles/legend/DSM_6_1.png" /> 147.808<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/DSM_6.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [4326315.563339, -752877.861204, 4328904.519416, -750818.669428]
        })
    });
var format_buildings_7 = new ol.format.GeoJSON();
var features_buildings_7 = format_buildings_7.readFeatures(json_buildings_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:32737'});
var jsonSource_buildings_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buildings_7.addFeatures(features_buildings_7);
var lyr_buildings_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buildings_7, 
                style: style_buildings_7,
                popuplayertitle: 'buildings',
                interactive: true,
                title: '<img src="styles/legend/buildings_7.png" /> buildings'
            });
var group_suitabilityanalysis = new ol.layer.Group({
                                layers: [lyr_buildings_7,],
                                fold: 'close',
                                title: 'suitability analysis'});
var group_terrainnanalysis = new ol.layer.Group({
                                layers: [lyr_DEM_3,lyr_HILLSHADE_4,lyr_ASP_5,lyr_DSM_6,],
                                fold: 'close',
                                title: 'terrainn analysis'});
var group_Accessibilityanalysis = new ol.layer.Group({
                                layers: [lyr_schools_0,lyr_repro_hospital_1,lyr_markets_2,],
                                fold: 'close',
                                title: 'Accessibility analysis'});

lyr_schools_0.setVisible(true);lyr_repro_hospital_1.setVisible(true);lyr_markets_2.setVisible(true);lyr_DEM_3.setVisible(true);lyr_HILLSHADE_4.setVisible(true);lyr_ASP_5.setVisible(true);lyr_DSM_6.setVisible(true);lyr_buildings_7.setVisible(true);
var layersList = [group_Accessibilityanalysis,group_terrainnanalysis,group_suitabilityanalysis];
lyr_schools_0.set('fieldAliases', {'id': 'id', 'Names': 'Names', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'name': 'name', 'amenity': 'amenity', 'capacity': 'capacity', 'isced_leve': 'isced_leve', 'layer': 'layer', 'path': 'path', });
lyr_repro_hospital_1.set('fieldAliases', {'id': 'id', 'name_1': 'name_1', });
lyr_markets_2.set('fieldAliases', {'id': 'id', 'Names': 'Names', });
lyr_buildings_7.set('fieldAliases', {'confidence': 'confidence', 'area_in_me': 'area_in_me', });
lyr_schools_0.set('fieldImages', {'id': '', 'Names': '', 'osm_id': '', 'osm_type': '', 'name': '', 'amenity': '', 'capacity': '', 'isced_leve': '', 'layer': '', 'path': '', });
lyr_repro_hospital_1.set('fieldImages', {'id': 'TextEdit', 'name_1': 'TextEdit', });
lyr_markets_2.set('fieldImages', {'id': '', 'Names': '', });
lyr_buildings_7.set('fieldImages', {'confidence': 'TextEdit', 'area_in_me': 'TextEdit', });
lyr_schools_0.set('fieldLabels', {'id': 'no label', 'Names': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'name': 'no label', 'amenity': 'no label', 'capacity': 'no label', 'isced_leve': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_repro_hospital_1.set('fieldLabels', {'id': 'no label', 'name_1': 'no label', });
lyr_markets_2.set('fieldLabels', {'id': 'no label', 'Names': 'no label', });
lyr_buildings_7.set('fieldLabels', {'confidence': 'no label', 'area_in_me': 'no label', });
lyr_buildings_7.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});