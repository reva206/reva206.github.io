var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_SPBU_Pekanbaru_1 = new ol.format.GeoJSON();
var features_SPBU_Pekanbaru_1 = format_SPBU_Pekanbaru_1.readFeatures(json_SPBU_Pekanbaru_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SPBU_Pekanbaru_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SPBU_Pekanbaru_1.addFeatures(features_SPBU_Pekanbaru_1);
var lyr_SPBU_Pekanbaru_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SPBU_Pekanbaru_1, 
                style: style_SPBU_Pekanbaru_1,
                popuplayertitle: 'SPBU_Pekanbaru',
                interactive: true,
                title: '<img src="styles/legend/SPBU_Pekanbaru_1.png" /> SPBU_Pekanbaru'
            });
var format_jalan_pkuhighway_pekanbaru_2 = new ol.format.GeoJSON();
var features_jalan_pkuhighway_pekanbaru_2 = format_jalan_pkuhighway_pekanbaru_2.readFeatures(json_jalan_pkuhighway_pekanbaru_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_jalan_pkuhighway_pekanbaru_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_jalan_pkuhighway_pekanbaru_2.addFeatures(features_jalan_pkuhighway_pekanbaru_2);
var lyr_jalan_pkuhighway_pekanbaru_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_jalan_pkuhighway_pekanbaru_2, 
                style: style_jalan_pkuhighway_pekanbaru_2,
                popuplayertitle: 'jalan_pku — highway_pekanbaru',
                interactive: false,
    title: 'jalan_pku — highway_pekanbaru<br />\
    <img src="styles/legend/jalan_pkuhighway_pekanbaru_2_0.png" /> primary<br />\
    <img src="styles/legend/jalan_pkuhighway_pekanbaru_2_1.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_SPBU_Pekanbaru_1.setVisible(true);lyr_jalan_pkuhighway_pekanbaru_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_SPBU_Pekanbaru_1,lyr_jalan_pkuhighway_pekanbaru_2];
lyr_SPBU_Pekanbaru_1.set('fieldAliases', {'Nama SPBU': 'Nama SPBU', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_jalan_pkuhighway_pekanbaru_2.set('fieldAliases', {'highway': 'highway', 'ramp': 'ramp', 'structure': 'structure', 'step_count': 'step_count', 'handrail': 'handrail', 'parking:both:orientation': 'parking:both:orientation', 'cutline': 'cutline', 'stairs': 'stairs', 'toll': 'toll', 'mtb:scale': 'mtb:scale', 'motorbike': 'motorbike', 'oneway:motorcycle': 'oneway:motorcycle', 'mtb': 'mtb', 'name:right': 'name:right', 'name:left': 'name:left', 'noexit': 'noexit', 'trail_visibility': 'trail_visibility', 'construction': 'construction', 'sidewalk:right': 'sidewalk:right', 'sidewalk:left': 'sidewalk:left', 'reference': 'reference', 'official_name:en': 'official_name:en', 'wheelchair': 'wheelchair', 'crossing:signals': 'crossing:signals', 'crossing:markings': 'crossing:markings', 'crossing': 'crossing', 'footway': 'footway', 'mosque': 'mosque', 'addr:city': 'addr:city', 'kerb': 'kerb', 'source:width': 'source:width', 'bridge:name:en': 'bridge:name:en', 'turn:lanes:backward': 'turn:lanes:backward', 'incline': 'incline', 'turn:lanes': 'turn:lanes', 'covered': 'covered', 'source:maxspeed': 'source:maxspeed', 'nama': 'nama', 'tunnel': 'tunnel', 'level': 'level', 'indoor': 'indoor', 'description': 'description', 'man_made': 'man_made', 'designation': 'designation', 'cutting': 'cutting', 'operator': 'operator', 'motorroad': 'motorroad', 'entrance': 'entrance', 'destination': 'destination', 'emergency': 'emergency', 'divider': 'divider', 'tracktype': 'tracktype', 'moped': 'moped', 'bike_ride': 'bike_ride', 'ford': 'ford', 'parking:both': 'parking:both', 'cycleway:both': 'cycleway:both', 'trucks': 'trucks', 'import': 'import', 'maxweight:signed': 'maxweight:signed', 'horse': 'horse', 'service': 'service', 'addr:street': 'addr:street', 'website': 'website', 'old_name': 'old_name', 'bus': 'bus', 'bridge:structure': 'bridge:structure', 'truck': 'truck', 'motorcycle': 'motorcycle', 'motorcar': 'motorcar', 'cycleway': 'cycleway', 'postal_code': 'postal_code', 'sidewalk:both:surface': 'sidewalk:both:surface', 'oneway:motorcar': 'oneway:motorcar', 'name:zh-Hant': 'name:zh-Hant', 'name:zh-Hans': 'name:zh-Hans', 'name:zh': 'name:zh', 'name:ms': 'name:ms', 'name:id': 'name:id', 'alt_name:en': 'alt_name:en', 'name:en': 'name:en', 'side': 'side', 'lanes:forward': 'lanes:forward', 'lanes:backward': 'lanes:backward', 'motor_vehicle': 'motor_vehicle', 'foot': 'foot', 'bicycle': 'bicycle', 'access': 'access', 'official_name:ms-Arab': 'official_name:ms-Arab', 'layer': 'layer', 'bridge:name': 'bridge:name', 'bridge': 'bridge', 'official_name': 'official_name', 'junction': 'junction', 'width': 'width', 'smoothness': 'smoothness', 'sidewalk': 'sidewalk', 'maxspeed:type': 'maxspeed:type', 'lit': 'lit', 'lane_markings': 'lane_markings', 'oneway:conditional': 'oneway:conditional', 'alt_name': 'alt_name', 'embankment': 'embankment', 'name:ms-Arab': 'name:ms-Arab', 'surface': 'surface', 'ref': 'ref', 'oneway': 'oneway', 'name': 'name', 'maxspeed': 'maxspeed', 'lanes': 'lanes', 'int_ref': 'int_ref', });
lyr_SPBU_Pekanbaru_1.set('fieldImages', {'Nama SPBU': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_jalan_pkuhighway_pekanbaru_2.set('fieldImages', {'highway': 'TextEdit', 'ramp': 'TextEdit', 'structure': 'TextEdit', 'step_count': 'TextEdit', 'handrail': 'TextEdit', 'parking:both:orientation': 'TextEdit', 'cutline': 'TextEdit', 'stairs': 'TextEdit', 'toll': 'TextEdit', 'mtb:scale': 'TextEdit', 'motorbike': 'TextEdit', 'oneway:motorcycle': 'TextEdit', 'mtb': 'TextEdit', 'name:right': 'TextEdit', 'name:left': 'TextEdit', 'noexit': 'TextEdit', 'trail_visibility': 'TextEdit', 'construction': 'TextEdit', 'sidewalk:right': 'TextEdit', 'sidewalk:left': 'TextEdit', 'reference': 'TextEdit', 'official_name:en': 'TextEdit', 'wheelchair': 'TextEdit', 'crossing:signals': 'TextEdit', 'crossing:markings': 'TextEdit', 'crossing': 'TextEdit', 'footway': 'TextEdit', 'mosque': 'TextEdit', 'addr:city': 'TextEdit', 'kerb': 'TextEdit', 'source:width': 'TextEdit', 'bridge:name:en': 'TextEdit', 'turn:lanes:backward': 'TextEdit', 'incline': 'TextEdit', 'turn:lanes': 'TextEdit', 'covered': 'TextEdit', 'source:maxspeed': 'TextEdit', 'nama': 'TextEdit', 'tunnel': 'TextEdit', 'level': 'TextEdit', 'indoor': 'TextEdit', 'description': 'TextEdit', 'man_made': 'TextEdit', 'designation': 'TextEdit', 'cutting': 'TextEdit', 'operator': 'TextEdit', 'motorroad': 'TextEdit', 'entrance': 'TextEdit', 'destination': 'TextEdit', 'emergency': 'TextEdit', 'divider': 'TextEdit', 'tracktype': 'TextEdit', 'moped': 'TextEdit', 'bike_ride': 'TextEdit', 'ford': 'TextEdit', 'parking:both': 'TextEdit', 'cycleway:both': 'TextEdit', 'trucks': 'TextEdit', 'import': 'TextEdit', 'maxweight:signed': 'TextEdit', 'horse': 'TextEdit', 'service': 'TextEdit', 'addr:street': 'TextEdit', 'website': 'TextEdit', 'old_name': 'TextEdit', 'bus': 'TextEdit', 'bridge:structure': 'TextEdit', 'truck': 'TextEdit', 'motorcycle': 'TextEdit', 'motorcar': 'TextEdit', 'cycleway': 'TextEdit', 'postal_code': 'TextEdit', 'sidewalk:both:surface': 'TextEdit', 'oneway:motorcar': 'TextEdit', 'name:zh-Hant': 'TextEdit', 'name:zh-Hans': 'TextEdit', 'name:zh': 'TextEdit', 'name:ms': 'TextEdit', 'name:id': 'TextEdit', 'alt_name:en': 'TextEdit', 'name:en': 'TextEdit', 'side': 'TextEdit', 'lanes:forward': 'TextEdit', 'lanes:backward': 'TextEdit', 'motor_vehicle': 'TextEdit', 'foot': 'TextEdit', 'bicycle': 'TextEdit', 'access': 'TextEdit', 'official_name:ms-Arab': 'TextEdit', 'layer': 'TextEdit', 'bridge:name': 'TextEdit', 'bridge': 'TextEdit', 'official_name': 'TextEdit', 'junction': 'TextEdit', 'width': 'TextEdit', 'smoothness': 'TextEdit', 'sidewalk': 'TextEdit', 'maxspeed:type': 'TextEdit', 'lit': 'TextEdit', 'lane_markings': 'TextEdit', 'oneway:conditional': 'TextEdit', 'alt_name': 'TextEdit', 'embankment': 'TextEdit', 'name:ms-Arab': 'TextEdit', 'surface': 'TextEdit', 'ref': 'TextEdit', 'oneway': 'TextEdit', 'name': 'TextEdit', 'maxspeed': 'TextEdit', 'lanes': 'TextEdit', 'int_ref': 'TextEdit', });
lyr_SPBU_Pekanbaru_1.set('fieldLabels', {'Nama SPBU': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_jalan_pkuhighway_pekanbaru_2.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'highway': 'no label', 'aeroway': 'no label', 'crossing:island': 'no label', 'tactile_paving': 'no label', 'ramp:wheelchair': 'no label', 'ramp': 'no label', 'structure': 'no label', 'step_count': 'no label', 'handrail': 'no label', 'parking:both:orientation': 'no label', 'cutline': 'no label', 'stairs': 'no label', 'toll': 'no label', 'mtb:scale': 'no label', 'motorbike': 'no label', 'oneway:motorcycle': 'no label', 'mtb': 'no label', 'name:right': 'no label', 'name:left': 'no label', 'noexit': 'no label', 'trail_visibility': 'no label', 'construction': 'no label', 'sidewalk:right': 'no label', 'sidewalk:left': 'no label', 'reference': 'no label', 'official_name:en': 'no label', 'wheelchair': 'no label', 'crossing:signals': 'no label', 'crossing:markings': 'no label', 'crossing': 'no label', 'footway': 'no label', 'mosque': 'no label', 'addr:city': 'no label', 'kerb': 'no label', 'source:width': 'no label', 'bridge:name:en': 'no label', 'turn:lanes:backward': 'no label', 'incline': 'no label', 'turn:lanes': 'no label', 'covered': 'no label', 'source:maxspeed': 'no label', 'nama': 'no label', 'tunnel': 'no label', 'level': 'no label', 'indoor': 'no label', 'description': 'no label', 'man_made': 'no label', 'designation': 'no label', 'cutting': 'no label', 'operator': 'no label', 'motorroad': 'no label', 'entrance': 'no label', 'destination': 'no label', 'emergency': 'no label', 'divider': 'no label', 'tracktype': 'no label', 'moped': 'no label', 'bike_ride': 'no label', 'ford': 'no label', 'parking:both': 'no label', 'cycleway:both': 'no label', 'trucks': 'no label', 'import': 'no label', 'maxweight:signed': 'no label', 'horse': 'no label', 'service': 'no label', 'addr:street': 'no label', 'website': 'no label', 'old_name': 'no label', 'bus': 'no label', 'bridge:structure': 'no label', 'truck': 'no label', 'motorcycle': 'no label', 'motorcar': 'no label', 'cycleway': 'no label', 'postal_code': 'no label', 'sidewalk:both:surface': 'no label', 'oneway:motorcar': 'no label', 'name:zh-Hant': 'no label', 'name:zh-Hans': 'no label', 'name:zh': 'no label', 'name:ms': 'no label', 'name:id': 'no label', 'alt_name:en': 'no label', 'name:en': 'no label', 'side': 'no label', 'lanes:forward': 'no label', 'lanes:backward': 'no label', 'motor_vehicle': 'no label', 'foot': 'no label', 'bicycle': 'no label', 'access': 'no label', 'official_name:ms-Arab': 'no label', 'layer': 'no label', 'bridge:name': 'no label', 'bridge': 'no label', 'official_name': 'no label', 'junction': 'no label', 'width': 'no label', 'smoothness': 'no label', 'sidewalk': 'no label', 'maxspeed:type': 'no label', 'lit': 'no label', 'lane_markings': 'no label', 'oneway:conditional': 'no label', 'alt_name': 'no label', 'embankment': 'no label', 'name:ms-Arab': 'no label', 'surface': 'no label', 'ref': 'no label', 'oneway': 'no label', 'name': 'no label', 'maxspeed': 'no label', 'lanes': 'no label', 'int_ref': 'no label', });
lyr_jalan_pkuhighway_pekanbaru_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});
window.onload = function() {

    var container = document.getElementById("info-spbu");

    var fiturSPBU = jsonSource_SPBU_Pekanbaru_1.getFeatures();

    fiturSPBU.forEach(function(feature){

        var card = document.createElement("div");
        card.className = "info-card";

        card.innerHTML = `
            <h3>${feature.get("Nama SPBU")}</h3>
            <p><b>Latitude:</b> ${feature.get("Latitude")}</p>
            <p><b>Longitude:</b> ${feature.get("Longitude")}</p>
        `;

        container.appendChild(card);

    });

};