var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_hospital_1 = new ol.format.GeoJSON();
var features_hospital_1 = format_hospital_1.readFeatures(json_hospital_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_hospital_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_hospital_1.addFeatures(features_hospital_1);
var lyr_hospital_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_hospital_1, 
                style: style_hospital_1,
                popuplayertitle: 'hospital',
                interactive: true,
                title: '<img src="styles/legend/hospital_1.png" /> hospital'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_hospital_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_hospital_1];
lyr_hospital_1.set('fieldAliases', {'id': 'id', 'City': 'City', 'State': 'State', 'District': 'District', 'Density': 'Density', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Rating': 'Rating', 'Number of Reviews': 'Number of Reviews', });
lyr_hospital_1.set('fieldImages', {'id': '', 'City': '', 'State': '', 'District': '', 'Density': '', 'Latitude': '', 'Longitude': '', 'Rating': '', 'Number of Reviews': '', });
lyr_hospital_1.set('fieldLabels', {'id': 'no label', 'City': 'no label', 'State': 'no label', 'District': 'no label', 'Density': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', 'Rating': 'no label', 'Number of Reviews': 'no label', });
lyr_hospital_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});