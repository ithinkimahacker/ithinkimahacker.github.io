// [name, link, what it does, flags]. The flags are explained at the top of people.js.

export default {
  title: 'Pictures and places',
  items: [
    {
      id: 'pictures', title: 'Pictures and faces', icon: 'image', desc: 'Find where a picture came from, who is in it, and whether it was changed.',
      sections: [
        { title: 'Search with a picture', tools: [
          ['Google Lens', 'https://lens.google.com/', 'Finds where a picture appears and names what is in it.'],
          ['Yandex Images', 'https://yandex.com/images/', 'Reverse image search from Russia. Strong at matching faces and places.', 'p'],
          ['Bing Images', 'https://www.bing.com/images', 'Click the camera to search with a picture. It can also search one part of a picture.'],
          ['TinEye', 'https://tineye.com/', 'Finds the oldest and the largest copy of a picture.'],
          ['Copyseeker', 'https://copyseeker.net/', 'Reverse image search that lists pages using a picture.'],
          ['Lenso', 'https://lenso.ai/', 'Reverse search by face, by place or for copies.', 'l'],
          ['SauceNAO', 'https://saucenao.com/', 'Finds the artist and source of drawings and anime art.'],
          ['trace.moe', 'https://trace.moe/', 'Names the anime, the episode and the second from one screenshot.'],
          ['Search by Image', 'https://github.com/dessant/search-by-image', 'A browser add-on: right-click a picture to search 30 engines.', 'i']
        ] },
        { title: 'Faces', tools: [
          ['PimEyes', 'https://pimeyes.com/', 'Finds where photos of your own face appear on the web. Its rules forbid looking up strangers, and seeing the pages costs money.', 'p l'],
          ['FaceCheck.ID', 'https://facecheck.id/', 'Matches a face to social profiles, news stories and mugshots.', 'l'],
          ['Search4faces', 'https://search4faces.com/', 'Finds a face among VK, OK and TikTok profile photos.']
        ] },
        { title: 'Hidden details', tools: [
          ['ExifTool', 'https://exiftool.org/', 'Reads every hidden detail in a photo or file: camera, time and place.', 'i'],
          ['Jimpl', 'https://jimpl.com/', 'Upload a photo to see where and when it was taken. The site deletes it after 24 hours.'],
          ['Pic2Map', 'https://www.pic2map.com/', 'Puts a photo on a map from the place saved inside it. Tick “Keep photos private” first, or the upload can become public.'],
          ['Metadata2Go', 'https://www.metadata2go.com/', 'Reads the hidden details of photos, videos and documents.']
        ] },
        { title: 'Real or fake', tools: [
          ['FotoForensics', 'https://fotoforensics.com/', 'Shows error levels and hidden details that can point to an edit. It does not say if a picture is fake.'],
          ['Forensically', 'https://29a.ch/photo-forensics/', 'Finds copied areas, odd noise and edits, in your browser.'],
          ['InVID', 'https://www.invid-project.eu/tools-and-services/invid-verification-plugin/', 'A browser add-on reporters use to check photos and videos.', 'i'],
          ['Content Credentials', 'https://verify.contentauthenticity.org/', 'Reads the signed history that some cameras and AI tools attach to a picture.'],
          ['AI or Not', 'https://www.aiornot.com/', 'Guesses whether a picture was made by AI.', 'a l'],
          ['Hive AI detector', 'https://hivemoderation.com/ai-generated-content-detection', 'Scores how likely a picture, video or text is AI-made.', 'l'],
          ['Fact Check Explorer', 'https://toolbox.google.com/factcheck/explorer', 'Searches what fact-checkers wrote about a claim or a picture.']
        ] },
        { title: 'Make it clearer', tools: [
          ['Upscayl', 'https://upscayl.org/', 'Makes small or blurry pictures larger and sharper.', 'i'],
          ['Depix', 'https://codeberg.org/spipm/Depixelization_poc', 'Recovers text from a pixelated screenshot. It shows why pixelating is not hiding.', 'p i']
        ] }
      ]
    },
    {
      id: 'video', title: 'Video and webcams', icon: 'video-camera', desc: 'Search inside videos, find deleted ones, and watch live cameras.',
      sections: [
        { title: 'YouTube', tools: [
          ['Filmot', 'https://filmot.com/', 'Searches the subtitles of YouTube videos for words someone said.', 'p'],
          ['YouTube Geofind', 'https://mattw.io/youtube-geofind/', 'Finds videos that were uploaded near a place on the map.', 'p'],
          ['YouTube Metadata', 'https://mattw.io/youtube-metadata/', 'Everything YouTube knows about a video or channel on one page.'],
          ['Unlisted Videos', 'https://unlistedvideos.com/', 'A list of unlisted YouTube videos that people sent in.', 'p'],
          ['Find YouTube Video', 'https://findyoutubevideo.thetechrobo.ca/', 'Looks for a deleted video in the web archives.'],
          ['Hadzy', 'https://hadzy.com/', 'Searches and sorts all the comments under a YouTube video.']
        ] },
        { title: 'Any video', tools: [
          ['yt-dlp', 'https://github.com/yt-dlp/yt-dlp', 'Saves video from thousands of sites, with its details.', 'i'],
          ['Whisper', 'https://github.com/openai/whisper', 'Turns speech into text, in about 100 languages.', 'i'],
          ['Anilyzer', 'https://anilyzer.com/', 'Steps through a YouTube or Vimeo video one frame at a time, or in slow motion.'],
          ['Internet Archive TV News', 'https://archive.org/details/tv', 'Search what was said on US TV news since 2009, by the words spoken.', 'US']
        ] },
        { title: 'Live cameras', tools: [
          ['EarthCam', 'https://www.earthcam.com/', 'Live public cameras in cities and landmarks around the world.'],
          ['Windy Webcams', 'https://www.windy.com/webcams', 'Thousands of outdoor cameras on a weather map.'],
          ['SkylineWebcams', 'https://www.skylinewebcams.com/', 'Live streams of streets, beaches and squares.'],
          ['WebcamTaxi', 'https://www.webcamtaxi.com/', 'Live public cameras sorted by country.']
        ] }
      ]
    },
    {
      id: 'maps', title: 'Maps and satellites', icon: 'map-trifold', desc: 'See any place from the street and from space, now and years ago.',
      sections: [
        { title: 'From the street', tools: [
          ['Google Maps', 'https://www.google.com/maps', 'Street View keeps its old photos. Click the date to go back in time.'],
          ['Mapillary', 'https://www.mapillary.com/app/', 'Street photos uploaded by people, also where Google never drove.'],
          ['KartaView', 'https://kartaview.org/map', 'Another open collection of street-level photos.'],
          ['Bing Maps', 'https://www.bing.com/maps', 'Bird’s eye photos taken at an angle, so you see the sides of buildings.'],
          ['Yandex Maps', 'https://yandex.com/maps/', 'Street panoramas of Russia and the countries around it.'],
          ['Baidu Maps', 'https://map.baidu.com/', 'Street view of cities in China.', 'CN'],
          ['Kakao Map', 'https://map.kakao.com/', 'Street view of South Korea, where Google shows little.', 'KR'],
          ['OneMap', 'https://www.onemap.gov.sg/', 'The official detailed map, with land plots and school zones.', 'SG']
        ] },
        { title: 'From above', tools: [
          ['Google Earth', 'https://earth.google.com/web/', 'Satellite photos with a time slider that shows how a place changed.'],
          ['Esri Wayback', 'https://livingatlas.arcgis.com/wayback/', 'Every past version of Esri’s satellite map, side by side.'],
          ['Copernicus Browser', 'https://browser.dataspace.copernicus.eu/', 'A fresh satellite photo of anywhere on Earth every few days.'],
          ['NASA Worldview', 'https://worldview.earthdata.nasa.gov/', 'A daily satellite picture of the whole planet, going back over 20 years.'],
          ['Zoom Earth', 'https://zoom.earth/', 'Near-live weather satellites, storms and fires.'],
          ['NASA FIRMS', 'https://firms.modaps.eosdis.nasa.gov/map/', 'Fires seen from space in the last hours. Used to spot wildfires and strikes.', 'p'],
          ['Earth Engine Timelapse', 'https://earthengine.google.com/timelapse/', 'Watch any place change from 1984 to 2022.'],
          ['USGS EarthExplorer', 'https://earthexplorer.usgs.gov/', 'Decades of aerial and satellite pictures, back to spy photos from the 1960s.', 'a'],
          ['Soar Atlas', 'https://soaratlas.com/', 'Satellite, drone and old maps that people share.'],
          ['Satellites.pro', 'https://satellites.pro/', 'Compares the satellite maps of several providers for one place.']
        ] },
        { title: 'Work out where a photo was taken', tools: [
          ['SunCalc', 'https://www.suncalc.org/', 'Shows where the sun stands and how long shadows are, for any place and time.'],
          ['ShadeMap', 'https://shademap.app/', 'Draws the shadows of buildings and hills on a map, for any date and hour.', 'l'],
          ['PeakVisor', 'https://peakvisor.com/', 'Names the mountains on a skyline.', 'l'],
          ['Overpass Turbo', 'https://overpass-turbo.eu/', 'Asks OpenStreetMap for every object of one kind in an area.'],
          ['OpenStreetMap Search', 'https://osm-search.bellingcat.com/', 'Finds places where things stand near each other, like a school next to a bridge.', 'a'],
          ['GeoHints', 'https://geohints.com/', 'Bollards, road lines, number plates and signs by country.'],
          ['Plonk It', 'https://www.plonkit.net/', 'A guide to recognising each country from the street.'],
          ['Picarta', 'https://picarta.ai/', 'An AI guess at where a photo was taken.', 'l'],
          ['Pl@ntNet', 'https://identify.plantnet.org/', 'Names a plant from a photo, which narrows down the region.'],
          ['License Plate Mania', 'https://www.licenseplatemania.com/', 'Photos of number plates from every country.'],
          ['Meteostat', 'https://meteostat.net/', 'The weather at any place on any past day, to test the date of a photo.']
        ] },
        { title: 'Special maps', tools: [
          ['Wikimapia', 'https://wikimapia.org/', 'A map where people labelled buildings, bases and factories.', 'p'],
          ['Open Infrastructure Map', 'https://openinframap.org/', 'Power lines, substations, pipelines and telecom masts.', 'p'],
          ['Submarine Cable Map', 'https://www.submarinecablemap.com/', 'Every internet cable under the sea and where it lands.'],
          ['OpenRailwayMap', 'https://www.openrailwaymap.org/', 'Railway lines, signals and speed limits worldwide.'],
          ['MapChecking', 'https://www.mapchecking.com/', 'Works out how many people fit in an area, to test crowd claims.'],
          ['Liveuamap', 'https://liveuamap.com/', 'News from wars and crises, pinned on a live map.', 'l'],
          ['GeoNames', 'https://www.geonames.org/', 'Place names in every language and spelling.'],
          ['Free Map Tools', 'https://www.freemaptools.com/', 'Draw a radius, measure a distance, find postcodes inside a circle.']
        ] }
      ]
    },
    {
      id: 'transport', title: 'Planes, ships and cars', icon: 'airplane-tilt', desc: 'Follow almost anything that moves, live, and see who owns it.',
      sections: [
        { title: 'Planes', tools: [
          ['ADS-B Exchange', 'https://globe.adsbexchange.com/', 'A live map of aircraft that hides nothing. Military and private jets are on it.', 'p'],
          ['Flightradar24', 'https://www.flightradar24.com/', 'The best known live flight map.', 'l'],
          ['FlightAware', 'https://www.flightaware.com/', 'The past flights of a plane, by flight or tail number.', 'l'],
          ['adsb.lol', 'https://adsb.lol/', 'An open, unfiltered flight map run by volunteers.'],
          ['OpenSky Network', 'https://opensky-network.org/', 'Flight tracking data for research, with history.', 'a'],
          ['LiveATC', 'https://www.liveatc.net/', 'Listen live to air traffic control at airports worldwide.', 'p'],
          ['Planespotters', 'https://www.planespotters.net/', 'Photos and owner history of almost every airliner.'],
          ['JetPhotos', 'https://www.jetphotos.com/', 'Millions of aircraft photos, searchable by registration.'],
          ['FAA Registry', 'https://registry.faa.gov/aircraftinquiry/', 'Who owns an aircraft, by tail number or by name.', 'p US'],
          ['Aviation Safety Network', 'https://aviation-safety.net/', 'Every recorded air accident and incident.']
        ] },
        { title: 'Ships', tools: [
          ['MarineTraffic', 'https://www.marinetraffic.com/', 'A live map of ships at sea and in port.', 'l'],
          ['VesselFinder', 'https://www.vesselfinder.com/', 'Live ship positions and port calls.', 'l'],
          ['MyShipTracking', 'https://www.myshiptracking.com/', 'Another live map of ships and ports.'],
          ['Global Fishing Watch', 'https://globalfishingwatch.org/map/', 'Fishing boats worldwide, also when they switch their trackers off.', 'p'],
          ['Equasis', 'https://www.equasis.org/', 'Owner, inspections and history of any merchant ship.', 'a'],
          ['ShipSpotting', 'https://www.shipspotting.com/', 'Photos of ships, searchable by name or number.'],
          ['Track-Trace', 'https://www.track-trace.com/', 'Follows a shipping container, air cargo or parcel by its number.']
        ] },
        { title: 'Trains', tools: [
          ['Zugfinder', 'https://www.zugfinder.net/en/start', 'Live positions and delays of trains in central Europe.', 'EU'],
          ['Realtime Trains', 'https://www.realtimetrains.co.uk/', 'Every train movement, also freight and empty trains.', 'UK'],
          ['Transitland', 'https://www.transit.land/', 'Timetables and routes of public transport in thousands of cities.']
        ] },
        { title: 'Cars', tools: [
          ['Vehicle enquiry', 'https://vehicleenquiry.service.gov.uk/', 'Type a number plate and get the car’s colour, age, tax and test status.', 'p UK'],
          ['MOT history', 'https://www.check-mot.service.gov.uk/', 'Every yearly test of a car, with mileage and what failed.', 'UK'],
          ['VIN Decoder', 'https://vpic.nhtsa.dot.gov/decoder/', 'What the number on a car says: maker, model, factory and year.', 'US'],
          ['VINCheck', 'https://www.nicb.org/vincheck', 'Says whether a car was reported stolen or written off.', 'US'],
          ['PlatesMania', 'https://platesmania.com/', 'Photos of cars by number plate, from many countries.']
        ] },
        { title: 'Satellites', tools: [
          ['N2YO', 'https://www.n2yo.com/', 'Tracks any satellite, and tells you when it passes over you.'],
          ['Satellite Map', 'https://satellitemap.space/', 'A live globe of Starlink and other satellites.'],
          ['Heavens-Above', 'https://heavens-above.com/', 'When and where to see satellites and the space station from your home.']
        ] }
      ]
    },
    {
      id: 'signals', title: 'Wi-Fi and radio', icon: 'cell-tower', desc: 'The air is full of signals. These map them or let you listen, which not every country allows.',
      sections: [
        { title: 'Wi-Fi and phone masts', tools: [
          ['WiGLE', 'https://wigle.net/', 'A world map of Wi-Fi networks. Look up a network’s name to see where it is.', 'p a'],
          ['OpenCelliD', 'https://opencellid.org/', 'Where mobile phone masts stand, worldwide.'],
          ['CellMapper', 'https://www.cellmapper.net/map', 'Phone masts and their reach, by network.']
        ] },
        { title: 'Listen', tools: [
          ['Broadcastify', 'https://www.broadcastify.com/', 'Listen live to police, fire and ambulance radio.', 'p'],
          ['OpenMHz', 'https://openmhz.com/', 'Recorded police and emergency radio calls you can scroll back through.', 'US'],
          ['WebSDR', 'http://websdr.org/', 'Tune real radio receivers around the world from your browser.'],
          ['Radio Garden', 'https://radio.garden/', 'Spin a globe and listen to live radio anywhere.'],
          ['Priyom', 'https://priyom.org/', 'Times and frequencies of number stations, the spy broadcasts on short wave.', 'p']
        ] },
        { title: 'Look up', tools: [
          ['FCC ID', 'https://fccid.io/', 'Photos of the inside, manuals and test reports of any wireless gadget.', 'p'],
          ['MAC Vendors', 'https://macvendors.com/', 'Names the maker of a device from its MAC address.'],
          ['FCC licence search', 'https://wireless2.fcc.gov/UlsApp/UlsSearch/searchLicense.jsp', 'Radio licences. Amateur ones show the holder’s name and address.', 'US'],
          ['RadioReference', 'https://www.radioreference.com/db/', 'Which frequencies police, airports and companies use.', 'US'],
          ['Signal Identification Wiki', 'https://www.sigidwiki.com/', 'Name an unknown radio signal by how it looks and sounds.'],
          ['APRS.fi', 'https://aprs.fi/', 'A live map of amateur radio trackers: cars, balloons and weather stations.'],
          ['SatNOGS', 'https://network.satnogs.org/', 'Signals received from satellites by a worldwide network of home stations.']
        ] }
      ]
    }
  ]
};
