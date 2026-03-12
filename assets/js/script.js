// GoGreenIn JavaScript

// Handle Gallery navigation for all categories
function handleGalleryNavigation(event, category) {
    event.preventDefault();
    
    // Scroll to events gallery
    document.querySelector('#events-gallery').scrollIntoView({ behavior: 'smooth' });
    
    // Expand gallery and filter to specified category
    setTimeout(() => {
        const galleryContent = document.getElementById('galleryContent');
        const toggleText = document.querySelector('.toggle-text');
        const toggleIcon = document.querySelector('.toggle-icon');
        
        // Expand gallery if collapsed
        if (galleryContent.classList.contains('collapsed')) {
            galleryContent.classList.remove('collapsed');
            toggleText.textContent = 'Collapse';
            toggleIcon.textContent = '▼';
        }
        
        // Filter to specified category
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === category);
        });
        
        const eventItems = document.querySelectorAll('.event-item');
        eventItems.forEach(item => {
            if (item.dataset.category === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }, 500);
}

// Header gallery navigation functionality
document.addEventListener('DOMContentLoaded', () => {
    const galleryLinks = document.querySelectorAll('.gallery-link');
    
    galleryLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filter = link.dataset.filter;
            
            // Scroll to gallery section
            document.querySelector('#events-gallery').scrollIntoView({ behavior: 'smooth' });
            
            // Apply filter after scroll
            setTimeout(() => {
                const filterBtns = document.querySelectorAll('.filter-btn');
                const galleryItems = document.querySelectorAll('.gallery-item');
                
                // Update filter buttons
                filterBtns.forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.filter === filter);
                });
                
                // Filter gallery items
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.dataset.category === filter) {
                        item.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                    }
                });
            }, 500);
        });
    });
});

// Gallery filtering
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });
});

// Theme toggle functionality
function toggleTheme() {
    const body = document.body;
    const themeIcon = document.querySelector('.theme-icon');
    
    if (body.getAttribute('data-theme') === 'light') {
        body.removeAttribute('data-theme');
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'dark');
    } else {
        body.setAttribute('data-theme', 'light');
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'light');
    }
}

// Gallery expand/collapse functionality
function toggleGallery() {
    const galleryContent = document.getElementById('galleryContent');
    const toggleText = document.querySelector('.toggle-text');
    const toggleIcon = document.querySelector('.toggle-icon');
    
    if (galleryContent.classList.contains('collapsed')) {
        galleryContent.classList.remove('collapsed');
        toggleText.textContent = 'Collapse';
        toggleIcon.textContent = '▼';
        toggleIcon.style.transform = 'rotate(0deg)';
    } else {
        galleryContent.classList.add('collapsed');
        toggleText.textContent = 'Expand';
        toggleIcon.textContent = '▶';
        toggleIcon.style.transform = 'rotate(0deg)';
    }
}

// Timeline year modal functionality with all data embedded
const yearData = {
    '2026': {
        title: '18 Years Legacy',
        description: 'Continuing the environmental revolution with new endurance challenges.',
        image: 'data/2025/17th Anniversary-2025 Year.jpg',
        events: ['18th Anniversary preparation', 'Endurance challenges', 'Community expansion'],
        monthlyData: [
            {month: 'Mar', rides: 3, cyclists: 7, events: [
                {
                    name: 'Ride03 - 08-Mar-2026 - GreenRide WomensDay',
                    url: 'rides/08Mar2026_GreenRide_WomensDay.html',
                    photos: ["data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0000.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0001.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0002.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0006.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0010.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0011.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0012.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0014.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0015.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0017.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0031.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0032.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260308-WA0036.jpg","data/2026/03-March/Ride03_08Mar2026_GreenRide_WomensDay/IMG-20260310-WA0011.jpg"],
                    videos: [],
                    description: "Green Ride for International Women's Day 2026"
                },
                {
                    name: 'Ride02 - 07-Mar-2026 - SafeAthon',
                    url: 'rides/07Mar2026_SafeAthon.html',
                    photos: ["data/2026/03-March/Ride02_07Mar2026_SafeAthon/IMG-20260307-WA0000.jpg","data/2026/03-March/Ride02_07Mar2026_SafeAthon/IMG-20260307-WA0001.jpg","data/2026/03-March/Ride02_07Mar2026_SafeAthon/IMG-20260307-WA0002.jpg","data/2026/03-March/Ride02_07Mar2026_SafeAthon/IMG-20260307-WA0003.jpg","data/2026/03-March/Ride02_07Mar2026_SafeAthon/IMG-20260307-WA0010.jpg"],
                    videos: [],
                    description: 'Safe-A-Thon Road Safety Ride'
                },
                {
                    name: 'Ride01 - 01-Mar-2026 - Plantation Tribute',
                    url: 'rides/01Mar2026_PlantationTribute.html',
                    photos: ["data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260300.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260301.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260302.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260303.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260304.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260305.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260308.jpg","data/2026/03-March/Ride01_01Mar2026_PlantationTribute/IMG-20260309.jpg"],
                    videos: [],
                    description: 'Plantation Tribute to C.Madhav Rao & C.Yadhav Rao at GoGreen Community Farm Chikkaballapur'
                }
            ]},
            {month: 'Feb', rides: 4, cyclists: 10, events: [
                {
                    name: 'Ride04 - 22-Feb-2026 - rideToTerraceForest',
                    url: 'rides/22Feb2026_TerraceForest.html',
                    photos: ["data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0000.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0001.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0002.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0003.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0004.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0005.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0006.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0009.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0010.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0011.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0012.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0013.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0014.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0015.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0016.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0017.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0018.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0019.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0020.jpg","data/2026/02-February/Ride04 - 22-Feb-2026 - rideToTerraceForest/IMG_20260222_0021.jpg"],
                    videos: [],
                    description: 'Ride to Terrace Forest'
                },
                {
                    name: 'Ride03 - 15-Feb-2026 - Tribute ride to C Madava Rao',
                    url: 'rides/15Feb2026_TributeRideToCMadavaRao.html',
                    photos: ["data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_2026000.png", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_2026002.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_2026003.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_2026004.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_2026005.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_20260215_075148019.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_20260215_075210792.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_20260215_075310614.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_20260215_075316529.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_20260215_WA0008.jpg", "data/2026/02-February/Ride03_15Feb2026_TributeRideToCMadavaRao/IMG_20260215_WA1005.jpg"],
                    videos: [],
                    description: 'Tribute ride to C Madava Rao'
                },
                
                {name: 'Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon', url: 'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/hcl-cyclothon.html', youtubeVideos: ['https://youtube.com/shorts/gv7Bzuk8eYw?si=BXDnfItn8SXJy7Fc', 'https://youtube.com/shorts/xRHCs58zHf8?si=4So-ukANgDKHgwdy'], photos: [
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Image_001.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Image_002.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Image_003.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Image_004.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Image_005.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Image_006.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0067.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0068.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0069.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0070.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0071.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0073.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0076.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0078.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0079.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0080.jpg',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/IMG-20260208-WA0082.jpg'
                ], videos: [
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Video_001.mp4',
                    'data/2026/02-February/Ride02 - 08-Feb-2026 - Bengaluru\'s HCL Cyclothon/Video_002.mp4'
                ], description: 'Bengaluru\'s HCL Cyclothon'},
                
                {name: 'Ride01 - 01-Feb-2026 - ride to Vidhana Soudha', url: 'rides/01Feb2026_VidhanaSoudha.html', photos: [
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 0.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 1.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 2.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 3.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 4.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 5.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 6.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 7.jpg',
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 8.jpg'
                ], videos: [
                    'data/2026/02-February/Ride01 - 01-Feb-2026 - ride to Vidhana Soudha/GGI 01Febride 5.mp4'
                ], description: 'Ride to Vidhana Soudha'}
            ]},
            {month: 'Jan', rides: 6, cyclists: 25, events: [
                {name: 'Ride 6 - Art Exhibition at Chitrakala Parishath', url: 'rides/15Jan2026_ArtExhibition_Chitrakala.html', photos: [
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 00000.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 000001.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 000002.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 000003.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 00004.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 00005.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0001.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0002.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0004.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0005.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0008.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0010.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0012.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0014.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0015.jpg',
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Image 0017.jpg'
                ], videos: [
                    'data/2026/01-January/Art Exhibition - 15-Jan-2026 - Chitrakala Parishath/Video 00000.mp4'
                ], description: 'Art Exhibition at Chitrakala Parishath'},
                {name: 'Ride01 - 01-Feb-2026 - ride to Vidhana Soudha', url: '', photos: [], videos: [], description: ''},
                
                {name: 'Ride 5 - 26-Jan-2026 - Republic Day 2026 ride', url: 'rides/26Jan2026_RepublicDay.html', photos: [
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0000.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0001.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0002.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0003.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0011.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0019.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0020.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-0021.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-WA0015.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-WA0016.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-WA0018.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-WA0021.jpg',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/IMG-20260126-WA0022.jpg'
                ], videos: [
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/VID_20260126_072546992.mp4',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/VID_20260126_072614527.mp4',
                    'data/2026/01-January/Ride05 - 26-Jan-2026 - Republic Day 2026 ride/VID_20260126_072933760.mp4'
                ], description: 'Republic Day celebration ride'},
                {name: 'Ride 4 - 25-Jan-2026 - Leading Pinkathon Run-2026', url: 'rides/25Jan2026_Pinkathon.html', photos: [
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA00000.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA00001.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA00002.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA00003.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA00004.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA00005.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0007.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0009.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0011.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0020.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0044.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0081.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0084.jpg',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/IMG-20260125-WA0086.jpg'
                ], videos: [
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA00000.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA00001.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA00002.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0015.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0016.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0017.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0047.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0048.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0049.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0050.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0053.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0056.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0061.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0064.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0066.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0087.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0088.mp4',
                    'data/2026/01-January/Ride04 - 25-Jan-2026 - Leading Pinkathon Run-2026/VID-20260125-WA0089.mp4'
                ], description: 'Leading Pinkathon Run event'},
                {name: 'Ride 3 - KBDA Cycle Ride - Powered by HCL Cyclothon', url: 'rides/18Jan2026_KBDARide.html', photos: [
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845885/IMG-20260118-WA0003_e2npfr.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845881/IMG-20260118-WA0010_bmmupy.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845882/IMG-20260118-WA0011_vnffb0.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845881/IMG-20260118-WA0014_rshppa.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845890/IMG-20260118-WA0016_zkpvdh.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845882/IMG-20260118-WA0018_vdpalw.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845890/IMG-20260118-WA0040_ljkvxn.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845890/IMG-20260118-WA0041_czomzc.jpg'
                ], videos: [
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845890/VID-20260119-WA0020_cyexco.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845899/VID-20260119-WA0029_kfw9gf.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845884/VID-20260119-WA0030_cgqlgb.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845897/VID-20260119-WA0032_djaiwy.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845897/VID-20260119-WA0033_fcfokm.mp4'
                ], description: 'KBDA Cycle Ride powered by HCL Cyclothon'},
                {name: 'Ride 2 - www.GoGreenin.org website launch day', url: 'rides/11Jan2026_WebsiteLaunch.html', photos: [
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845893/IMG_20260111_073002956_HDR_v30gam.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845895/IMG_20260111_073042212_HDR_AE_vbxjze.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845894/IMG_20260111_073814382_t5o2oi.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845896/IMG_20260111_073854005_w7dbay.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845883/IMG_20260111_074206739_HDR_AE_dtuifq.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845897/IMG_20260111_084122945_pg6vlc.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845891/IMG-20260111-WA0009_mglz1t.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845884/IMG-20260111-WA0020_fy9yfh.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845886/IMG-20260111-WA0021_zwljsg.jpg'
                ], videos: [], description: 'Ride to Vidhana Soudha to Malleshwaram'},
                {name: 'Ride 1 - New Year Kickoff Ride - Endurance ride to Chikka Tirupathi', url: 'rides/04Jan2026_ChikkaTirupathi.html', photos: [
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845892/IMG-20260104-WA00_jz3kw8.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845888/IMG-20260104-WA0008_lov5q8.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845889/IMG-20260104-WA00099_vg9zq9.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845890/IMG-20260104-WA0010_fwka1q.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845888/IMG-20260104-WA0011_jw9rvp.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845888/IMG-20260104-WA0014_w56bmw.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845888/IMG-20260104-WA0016_xlvtqe.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845891/IMG-20260104-WA0017_pwldxc.jpg'
                ], videos: [
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845883/VID-20260104-WA0026_oasgpf.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845884/VID-20260104-WA0043_tmpzrt.mp4'
                ], description: 'Endurance ride to Chikka Tirupathi'}
            ]}
        ],
        url: '#2026-details'
    },
    '2025': {
        title: '17 Years Legacy',
        description: 'Continuing the environmental revolution with future vision.',
        image: 'data/2025/17th Anniversary-2025 Year.jpg',
        events: ['17th Anniversary celebration'], //'Future vision planning', 'Next generation initiatives'
        monthlyData: [
            {month: 'Dec', rides: 5, cyclists: 300, events: [
                {name: 'Ride 5 - GoGreen IRP Year End Ride', url: 'rides/28Dec2025_YearEnd.html', photos: [
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845887/IMG-20251228-WA0011_gqglsx.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845887/IMG-20251228-WA0012_dbhisf.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845891/IMG-20251228-WA0013_blzaql.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845892/IMG-20251228-WA0014_obpjer.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845892/IMG-20251228-WA0016_cynb1f.jpg'
                ], videos: [
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845889/VID-20251228-WA0045_obekvz.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845895/VID-20251228-WA0046_kvakgz.mp4'
                ]},
                {name: 'Ride 4 - 24-Dec-2025 Wednesday\'s ride to send off to GGI family\'s 2025 YearEndRide', url: 'rides/24Dec2025_Sendoff.html', photos: [
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845888/IMG_20251224_055237270_HDR_AE_qgitmf.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845883/IMG-20251224-WA002_kenmuq.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845886/IMG-20251224-WA003_lsf8mk.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845881/IMG-20251224-WA0026_f3qb2f.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845886/IMG-20251224-WA0028_fttse7.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845885/IMG-20251224-WA0029_hlgrq9.jpg',
                    'data/2025/12-December/24-Dec-2025 WednesDay/IMG-20251224-WA0030.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845886/IMG-20251224-WA0032_z8cfgu.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845889/IMG-20251224-WA0033_tfdbpx.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845889/IMG-20251224-WA0034_aisbxk.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845887/IMG-20251224-WA0035_r9phpd.jpg',
                    'https://res.cloudinary.com/dv6y9ykt9/image/upload/v1768845892/IMG-20251224-WA0049_zfghis.jpg'
                ], videos: [
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845892/VID-20251224-WA0038_nnfher.mp4',
                    'https://res.cloudinary.com/dv6y9ykt9/video/upload/v1768845900/VID-20251224-WA0039_tmzzyn.mp4'
                ]},
                {name: 'Ride 3 - 17th Anniversary Celebration', url: 'rides/17thAnniversary_2025.html', additionalUrl: 'https://drive.google.com/drive/folders/1G30nMM-8f7A0kyYcdw6-KDJsxLUGGiHv'},
                {name: 'Ride 2 - 14-Dec-2025 Sunday\'s ride', url: 'rides/14Dec2025_Sunday.html'},
                {name: 'Ride 1 - Christmas Ride', url: ''}
            ]},
            {month: 'Nov', rides: 4, cyclists: 210, events: ['Ride 4 - Thanksgiving Ride', 'Ride 3 - Winter Prep', 'Ride 2 - Air Quality Awareness', 'Ride 1 - Diwali Celebration']},
            {month: 'Oct', rides: 4, cyclists: 195, events: ['Event 4 - Community Bonding', 'Event 3 - Heritage Tour', 'Event 2 - Festival of Lights Prep', 'Event 1 - Dussehra Ride']},
            {month: 'Sep', rides: 4, cyclists: 185, events: [
                {name: 'Event 4 - Tour-De-Mysore 2025', url: 'https://www.facebook.com/reel/1532990601217812'},
                {name: 'Event 3 - Clean-up Drive', url: ''},
                {name: 'Event 2 - Ganesh Festival', url: ''},
                {name: 'Event 1 - Post-Monsoon Revival', url: ''}
            ]},
            {month: 'Aug', rides: 6, cyclists: 280, events: [
                {name: "Ride - 15-Aug-2019 - Independence Day Ride with Krumbiegel's Great Granddaughter", url: 'rides/15Aug2019_IndependenceDayRide.html', photos: [], videos: [], description: "Independence Day ride with great granddaughter of Gustav Krumbiegel"},
                'Event 5 - Independence Recognition', 'Event 4 - Patriotic Award', 'Event 3 - Media Coverage', 'Event 2 - Policy Advocacy', 'Event 1 - Freedom Celebration'
            ]},
            {month: 'Jul', rides: 3, cyclists: 150, events: ['Event 3 - Community Meet', 'Event 2 - Indoor Training', 'Event 1 - Monsoon Ride']},
            {month: 'Jun', rides: 4, cyclists: 200, events: ['Event 4 - Mid-Year Review', 'Event 3 - Safety Awareness', 'Event 2 - Monsoon Prep', 'Event 1 - World Environment Day']},
            {month: 'May', rides: 4, cyclists: 175, events: ['Event 4 - Youth Engagement', 'Event 3 - Lake Restoration', 'Event 2 - Mother\'s Day Special', 'Event 1 - May Day Ride']},
            {month: 'Apr', rides: 4, cyclists: 190, events: ['Event 4 - Fitness Challenge', 'Event 3 - Community Service', 'Event 2 - Summer Prep Ride', 'Event 1 - Earth Day Special']},
            {month: 'Mar', rides: 6, cyclists: 220, events: [
                {name: 'Ride01 - 09-Mar-2025 - Vidhana Soudha & Dharmarayaswamy Temple', url: 'rides/09Mar2025_VidhanaSoudha_DharmarayaswamyTemple.html', photos: ["data/2025/03-March/Ride01_09Mar2025_VidhanaSoudha_DharmarayaswamyTemple/IMG-20260309-WA0000.jpg","data/2025/03-March/Ride01_09Mar2025_VidhanaSoudha_DharmarayaswamyTemple/IMG-20260309-WA0001.jpg","data/2025/03-March/Ride01_09Mar2025_VidhanaSoudha_DharmarayaswamyTemple/IMG-20260309-WA0002.jpg","data/2025/03-March/Ride01_09Mar2025_VidhanaSoudha_DharmarayaswamyTemple/IMG-20260309-WA0003.jpg","data/2025/03-March/Ride01_09Mar2025_VidhanaSoudha_DharmarayaswamyTemple/IMG-20260309-WA0004.jpg"], videos: [], description: 'Ride to Vidhana Soudha & Dharmarayaswamy Temple with breakfast at Gopal Tiffin Room Cubbonpete'},
                'Event 5 - Month End Ride', 'Event 4 - Endurance Challenge', 'Event 3 - Tree Plantation', "Event 2 - Women's Day Special", 'Event 1 - Spring Festival']},
            {month: 'Feb', rides: 7, cyclists: 170, events: [
                {name: 'Ride01 - 02-Feb-2025 - Endurance Ride to Gundanjanaya Temple', url: 'rides/02Feb2025_EnduranceRide_GundanjanayaTemple.html', photos: ['data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_000.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_001.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_002.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_003.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_004.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_005.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_006.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_007.jpg','data/2025/02-February/Ride01_02Feb2025_EnduranceRide_GundanjanayaTemple/IMG_008.jpg'], videos: [], description: 'Endurance ride to Gundanjanaya Temple'},
                'Event 4 - Heritage Route', 'Event 3 - Lake Cleaning Drive', 'Event 2 - Health Awareness', 'Event 1 - Valentine Ride'
            ]},
            {month: 'Jan', rides: 4, cyclists: 180, events: ['Ride 4 - Community Outreach Ride', 'Ride 3 - Weekend Wellness Ride', 'Ride 2 - Republic Day Preparation', 'Ride 1 - New Year Kickoff Ride']}
        ],
        url: '#2025-details'
    },
    '2024': {
        title: 'Continued Impact',
        description: 'Expanding environmental initiatives and climate action.',
        image: 'assets/images/GGI_Campaign2023.png',
        events: ['Climate action campaigns', 'Sustainable transport advocacy', 'Youth leadership programs'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 280, events: ['Event 4 - 16th Anniversary Ride', 'Event 3 - Year End Celebration', 'Event 2 - Winter Solstice', 'Event 1 - Christmas Special']},
            {month: 'Nov', rides: 4, cyclists: 195, events: ['Event 4 - Diwali Ride', 'Event 3 - Air Quality Drive', 'Event 2 - Heritage Tour', 'Event 1 - Festival Prep']},
            {month: 'Oct', rides: 4, cyclists: 210, events: ['Event 4 - Durga Puja Special', 'Event 3 - Clean Air Campaign', 'Event 2 - Community Service', 'Event 1 - Festive Season']},
            {month: 'Sep', rides: 4, cyclists: 200, events: ['Event 4 - September Impact', 'Event 3 - Climate Action', 'Event 2 - Sustainable Transport', 'Event 1 - Impact Focus']},
            {month: 'Aug', rides: 5, cyclists: 250, events: ['Event 5 - Impact Independence', 'Event 4 - Climate Patriotic', 'Event 3 - Sustainable Freedom', 'Event 2 - Transport Freedom', 'Event 1 - Independence Impact']},
            {month: 'Jul', rides: 3, cyclists: 170, events: ['Event 3 - Impact Monsoon', 'Event 2 - Indoor Impact', 'Event 1 - Climate Indoor']},
            {month: 'Jun', rides: 4, cyclists: 185, events: ['Event 4 - Impact Environment', 'Event 3 - Climate World Day', 'Event 2 - Sustainable Eco', 'Event 1 - Transport Environment']},
            {month: 'May', rides: 4, cyclists: 180, events: ['Event 4 - Impact May', 'Event 3 - Climate Growth', 'Event 2 - Sustainable Development', 'Event 1 - Transport Focus']},
            {month: 'Apr', rides: 4, cyclists: 175, events: ['Event 4 - Impact Spring', 'Event 3 - Climate Start', 'Event 2 - Sustainable Begin', 'Event 1 - Transport Launch']},
            {month: 'Mar', rides: 4, cyclists: 170, events: ['Event 4 - Impact March', 'Event 3 - Climate Planning', 'Event 2 - Sustainable Strategy', 'Event 1 - Transport Vision']},
            {month: 'Feb', rides: 7, cyclists: 170, events: ['Event 4 - Impact February', 'Event 3 - Climate Goal', 'Event 2 - Sustainable Target', 'Event 1 - Transport Mission']},
            {month: 'Jan', rides: 4, cyclists: 160, events: ['Event 4 - Impact New Year', 'Event 3 - Climate Resolution', 'Event 2 - Sustainable Vision', 'Event 1 - Transport Start']}
        ],
        url: '#2024-details'
    },
    '2023': {
        title: '15 Years Strong',
        description: 'Grown into Bangalore\'s largest cycling community.',
        image: 'assets/images/GGI_Campaign2023.png',
        events: ['15th Anniversary mega ride', '5000+ community members', 'Leadership development programs'],
        monthlyData: [
            {month: 'Dec', rides: 5, cyclists: 320, events: ['Event 5 - 15th Anniversary Mega Ride', 'Event 4 - Community Awards', 'Event 3 - Year Review', 'Event 2 - Winter Festival', 'Event 1 - Holiday Ride']},
            {month: 'Nov', rides: 4, cyclists: 185, events: ['Event 4 - Diwali Celebration', 'Event 3 - Light Festival', 'Event 2 - Community Bonding', 'Event 1 - Autumn Ride']},
            {month: 'Oct', rides: 4, cyclists: 200, events: ['Event 4 - Navratri Special', 'Event 3 - Cultural Ride', 'Event 2 - Heritage Route', 'Event 1 - Festival Season']},
            {month: 'Sep', rides: 4, cyclists: 190, events: ['Event 4 - September Strong', 'Event 3 - Community Growth', 'Event 2 - Milestone Progress', 'Event 1 - Strong Foundation']},
            {month: 'Aug', rides: 5, cyclists: 240, events: ['Event 5 - Strong Independence', 'Event 4 - 15 Years Patriotic', 'Event 3 - Community Freedom', 'Event 2 - Strong Celebration', 'Event 1 - Independence Strong']},
            {month: 'Jul', rides: 3, cyclists: 160, events: ['Event 3 - Strong Monsoon', 'Event 2 - Indoor Strong', 'Event 1 - Community Indoor']},
            {month: 'Jun', rides: 4, cyclists: 175, events: ['Event 4 - Strong Environment', 'Event 3 - 15 Years Green', 'Event 2 - Community Eco', 'Event 1 - Strong World Day']},
            {month: 'May', rides: 4, cyclists: 170, events: ['Event 4 - Strong May', 'Event 3 - Community Strong', 'Event 2 - 15 Years Growth', 'Event 1 - Strong Development']},
            {month: 'Apr', rides: 4, cyclists: 165, events: ['Event 4 - Strong Spring', 'Event 3 - Community April', 'Event 2 - 15 Years Building', 'Event 1 - Strong Foundation']},
            {month: 'Mar', rides: 4, cyclists: 160, events: ['Event 4 - Strong March', 'Event 3 - Community Planning', 'Event 2 - 15 Years Strategy', 'Event 1 - Strong Vision']},
            {month: 'Feb', rides: 7, cyclists: 155, events: ['Event 4 - Strong February', 'Event 3 - Community Goal', 'Event 2 - 15 Years Target', 'Event 1 - Strong Mission']},
            {month: 'Jan', rides: 4, cyclists: 150, events: ['Event 4 - Strong New Year', 'Event 3 - Community Resolution', 'Event 2 - 15 Years Vision', 'Event 1 - Strong Start']}
        ],
        url: '#2023-details'
    },
    '2022': {
        title: 'Innovation',
        description: 'Introduced new cycling routes and technology integration.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['New heritage route discovery', 'Technology integration', 'Fitness tracking initiatives'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 260, events: ['Event 4 - 14th Anniversary', 'Event 3 - Innovation Awards', 'Event 2 - Tech Integration', 'Event 1 - Year End Ride']},
            {month: 'Nov', rides: 4, cyclists: 175, events: ['Event 4 - Heritage Discovery', 'Event 3 - Route Innovation', 'Event 2 - Community Tech', 'Event 1 - Fitness Focus']},
            {month: 'Oct', rides: 4, cyclists: 190, events: ['Event 4 - Digital Campaign', 'Event 3 - Smart Cycling', 'Event 2 - Tech Adoption', 'Event 1 - Innovation Drive']},
            {month: 'Sep', rides: 4, cyclists: 180, events: ['Event 4 - September Innovation', 'Event 3 - Tech September', 'Event 2 - Route Discovery', 'Event 1 - Innovation Focus']},
            {month: 'Aug', rides: 5, cyclists: 220, events: ['Event 5 - Tech Independence', 'Event 4 - Innovation Patriotic', 'Event 3 - Digital Freedom', 'Event 2 - Route Freedom', 'Event 1 - Tech Celebration']},
            {month: 'Jul', rides: 3, cyclists: 140, events: ['Event 3 - Monsoon Innovation', 'Event 2 - Indoor Tech', 'Event 1 - Digital Monsoon']},
            {month: 'Jun', rides: 4, cyclists: 165, events: ['Event 4 - Tech Environment', 'Event 3 - Innovation Green', 'Event 2 - Digital Eco', 'Event 1 - Route Environment']},
            {month: 'May', rides: 4, cyclists: 160, events: ['Event 4 - Innovation May', 'Event 3 - Tech Growth', 'Event 2 - Digital Development', 'Event 1 - Route Planning']},
            {month: 'Apr', rides: 4, cyclists: 155, events: ['Event 4 - Tech Spring', 'Event 3 - Innovation Start', 'Event 2 - Digital Begin', 'Event 1 - Route Launch']},
            {month: 'Mar', rides: 4, cyclists: 150, events: ['Event 4 - Innovation March', 'Event 3 - Tech Planning', 'Event 2 - Digital Strategy', 'Event 1 - Route Vision']},
            {month: 'Feb', rides: 7, cyclists: 145, events: ['Event 4 - Tech February', 'Event 3 - Innovation Goal', 'Event 2 - Digital Target', 'Event 1 - Route Mission']},
            {month: 'Jan', rides: 4, cyclists: 140, events: ['Event 4 - Innovation New Year', 'Event 3 - Tech Resolution', 'Event 2 - Digital Vision', 'Event 1 - Route Start']}
        ],
        url: '#2022-details'
    },
    '2021': {
        title: 'Recovery & Growth',
        description: 'Bounced back stronger post-pandemic with renewed energy.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['Post-pandemic revival', 'New member onboarding', 'Enhanced safety measures'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 220, events: ['Event 4 - Recovery Celebration', 'Event 3 - Safety Protocol', 'Event 2 - New Member Welcome', 'Event 1 - Year End Revival']},
            {month: 'Nov', rides: 4, cyclists: 200, events: ['Event 4 - Growth Milestone', 'Event 3 - Community Rebuild', 'Event 2 - Safety First', 'Event 1 - Revival Ride']},
            {month: 'Oct', rides: 4, cyclists: 190, events: ['Event 4 - Post-Pandemic Strength', 'Event 3 - Community Recovery', 'Event 2 - Safe Cycling', 'Event 1 - Renewed Energy']}
        ],
        url: '#2021-details'
    },
    '2020': {
        title: 'Pandemic Resilience',
        description: 'Adapted to safe cycling practices during COVID-19.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['COVID-safe cycling protocols', 'Virtual community events', 'Health awareness campaigns'],
        monthlyData: [
            {month: 'Dec', rides: 2, cyclists: 50, events: ['Event 2 - Year End Virtual', 'Event 1 - Safe Distance Ride']},
            {month: 'Nov', rides: 2, cyclists: 45, events: ['Event 2 - Diwali Safety', 'Event 1 - Virtual Celebration']},
            {month: 'Oct', rides: 3, cyclists: 60, events: ['Event 3 - Outdoor Return', 'Event 2 - Safety Protocol', 'Event 1 - Cautious Restart']},
            {month: 'Mar', rides: 2, cyclists: 80, events: ['Event 2 - Pre-Lockdown', 'Event 1 - Last Normal Ride']},
            {month: 'Feb', rides: 7, cyclists: 180, events: ['Event 4 - Normal Operations', 'Event 3 - Community Strong', 'Event 2 - Regular Rides', 'Event 1 - February Active']},
            {month: 'Jan', rides: 4, cyclists: 190, events: ['Event 4 - New Year Strong', 'Event 3 - Community Active', 'Event 2 - Regular Schedule', 'Event 1 - January Kickoff']}
        ],
        url: '#2020-details'
    },
    '2019': {
        title: 'Recognition',
        description: 'Awarded for environmental initiatives and community impact.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['Environmental excellence award', 'Media coverage expansion', 'Policy advocacy initiatives'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 250, events: ['Event 4 - Recognition Celebration', 'Event 3 - Award Ceremony', 'Event 2 - Media Coverage', 'Event 1 - Year End Honor']},
            {month: 'Nov', rides: 4, cyclists: 240, events: ['Event 4 - Excellence Award', 'Event 3 - Community Recognition', 'Event 2 - Media Attention', 'Event 1 - Achievement Ride']},
            {month: 'Oct', rides: 4, cyclists: 230, events: ['Event 4 - Policy Advocacy', 'Event 3 - Government Meeting', 'Event 2 - Recognition Drive', 'Event 1 - Award Preparation']},
            {month: 'Sep', rides: 1, cyclists: 15, events: [
                {name: 'Ride01 - 01-Sep-2019 - Ride to MTB Race Event', url: 'rides/01Sep2019_MTBRaceEvent.html', photos: ['data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0000.jpg','data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0006.jpg','data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0021.jpg','data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0024.jpg','data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0025.jpg','data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0046.jpg','data/2019/09-September/Ride01_01Sep2019_MTBRaceEvent/IMG-20190901-WA0048.jpg'], videos: [], description: 'Ride to MTB Mountain Bike Race Event'}
            ]},
            {month: 'Aug', rides: 3, cyclists: 280, events: [
                {name: "Ride03 - 15-Aug-2019 - Independence Day Ride with Krumbiegel's Great Granddaughter", url: 'rides/15Aug2019_IndependenceDayRide.html', photos: ['data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_070810_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_0739588_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_07400399_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_0740039_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_081040_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_081048_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_081325_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_081405_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_082717_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_082724_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_082730_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_082806_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_082808_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083930_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083932_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083934_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083940_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083941_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083942_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_083948_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_084129_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_084133_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_084326_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_085753_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_090104_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_090112_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_090126_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_090141_compressed.jpg','data/2019/08-August/Ride03_15Aug2019_IndependenceDayRide/IMG_20190815_090442_compressed.jpg'], videos: [], description: "Independence Day ride with great granddaughter of Gustav Krumbiegel"},
                {name: 'Ride04 - 25-Aug-2019 - Embassy Pedal for the Planet', url: 'rides/25Aug2019_PedalForThePlanet.html', photos: ['data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00000.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00001.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00754_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00767_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00770_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00773_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00779_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/DSC00784_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0097_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0099_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0101_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0105.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0108_compressed.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0111.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0120.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0128.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0129.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMAG0131.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG-20190825-WA0062.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG-20190825-WA0063.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG-20190825-WA0066.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG-20190825-WA0067.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG-20190825-WA0069.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG-20190825-WA0071.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG_20190825_113815.jpg','data/2019/08-August/Ride04_25Aug2019_PedalForThePlanet/IMG_20190825_173124.jpg'], videos: [], description: 'Embassy Pedal for the Planet corporate cycling event at Embassy Springs Devanahalli'}
            ]},
            {month: 'Mar', rides: 6, cyclists: 185, events: [
                {name: 'Ride to support stopElevatorCorridor - 16-March-2019', url: 'rides/16March2019_StopElevatorCorridor.html', photos: [], videos: [], description: 'Stop Elevator Corridor Campaign'},
                {name: 'KnowABCofYourBike - 16-March-2019', url: 'rides/16March2019_KnowABCofYourBike.html', photos: [], videos: [], description: 'Know ABC of Your Bike'},
                {name: 'Event 4 - March Recognition', url: '', photos: [], videos: []},
                {name: 'Event 3 - Excellence Preparation', url: '', photos: [], videos: []},
                {name: 'Event 2 - Award Application', url: '', photos: [], videos: []},
                {name: 'Event 1 - Recognition Ride', url: '', photos: [], videos: []}
            ]}
        ],
        url: '#2019-details'
    },
    '2018': {
        title: '10 Years Legacy',
        description: 'Decade of environmental contribution and community building.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['10th Anniversary celebration', 'Government recognition', 'Legacy documentation'],
        monthlyData: [
            {month: 'Dec', rides: 5, cyclists: 240, events: ['Event 5 - 10th Anniversary Celebration', 'Event 4 - Decade Milestone', 'Event 3 - Government Recognition', 'Event 2 - Legacy Awards', 'Event 1 - Community Honor']},
            {month: 'Nov', rides: 4, cyclists: 160, events: ['Event 4 - Achievement Awards', 'Event 3 - Community Recognition', 'Event 2 - Milestone Celebration', 'Event 1 - Legacy Building']},
            {month: 'Oct', rides: 4, cyclists: 170, events: ['Event 4 - Documentation Drive', 'Event 3 - History Recording', 'Event 2 - Legacy Project', 'Event 1 - Memory Lane']}
        ],
        url: '#2018-details'
    },
    '2017': {
        title: 'Milestone Year',
        description: 'Reached 1000+ active cyclists and expanded impact.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['1000+ member milestone', 'Long distance rides', 'Environmental impact study'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 220, events: ['Event 4 - Milestone Celebration', 'Event 3 - 1000+ Achievement', 'Event 2 - Impact Study', 'Event 1 - Year End Success']},
            {month: 'Nov', rides: 4, cyclists: 210, events: ['Event 4 - November Milestone', 'Event 3 - Member Growth', 'Event 2 - Long Distance', 'Event 1 - Achievement Ride']},
            {month: 'Oct', rides: 4, cyclists: 200, events: ['Event 4 - October Growth', 'Event 3 - Impact Assessment', 'Event 2 - Distance Challenge', 'Event 1 - Milestone Progress']},
            {month: 'Mar', rides: 1, cyclists: 20, events: [
                {name: 'Ride01 - 01-Mar-2017 - Save Our Lakes Cleanup Ride & Organic Holi at Benniganahalli Lake', url: 'rides/01Mar2017_SaveOurLakes_BenniganahallLake_OrganicHoli.html', photos: ['data/2017/03-March/Ride01_01Mar2017_SaveOurLakes_BenniganahallLake_OrganicHoli/IMG_000.jpg','data/2017/03-March/Ride01_01Mar2017_SaveOurLakes_BenniganahallLake_OrganicHoli/IMG_001.jpg','data/2017/03-March/Ride01_01Mar2017_SaveOurLakes_BenniganahallLake_OrganicHoli/IMG_002.jpg','data/2017/03-March/Ride01_01Mar2017_SaveOurLakes_BenniganahallLake_OrganicHoli/IMG_003.jpg'], videos: [], description: 'Save Our Lakes cleanup ride to Benniganahalli Lake with organic Holi colours distribution in association with Prayuktha Foundation'}
            ]}
        ],
        url: '#2017-details'
    },
    '2016': {
        title: 'Digital Presence',
        description: 'Launched online community platform and digital campaigns.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['Facebook community launch', 'Online event coordination', 'Digital awareness campaigns'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 180, events: ['Event 4 - Digital Year End', 'Event 3 - Online Community', 'Event 2 - Facebook Launch', 'Event 1 - Digital Campaign']},
            {month: 'Nov', rides: 4, cyclists: 175, events: ['Event 4 - Digital Diwali', 'Event 3 - Online Coordination', 'Event 2 - Social Media', 'Event 1 - Digital Outreach']},
            {month: 'Oct', rides: 4, cyclists: 170, events: ['Event 4 - Digital Festival', 'Event 3 - Online Platform', 'Event 2 - Facebook Growth', 'Event 1 - Digital Expansion']},
            {month: 'Jan', rides: 5, cyclists: 150, events: [
                {name: 'Ride05 - Happy Streets event by Times Of India', url: 'rides/Jan2016_HappyStreets.html', photos: [
                    'data/2016/01-January/Ride05 - Happy Streets events by Times Of India/IMG-20260131-WA0002.jpg',
                    'data/2016/01-January/Ride05 - Happy Streets events by Times Of India/IMG-20260131-WA0003.jpg',
                    'data/2016/01-January/Ride05 - Happy Streets events by Times Of India/IMG-20260131-WA0004.jpg',
                    'data/2016/01-January/Ride05 - Happy Streets events by Times Of India/IMG-20260131-WA0005.jpg',
                    'data/2016/01-January/Ride05 - Happy Streets events by Times Of India/IMG-20260131-WA0006.jpg'
                ], videos: [], description: 'Happy Streets initiative by Times Of India'},
                {name: 'Event 4 - Digital New Year', url: '', photos: [], videos: []},
                {name: 'Event 3 - Online Goal', url: '', photos: [], videos: []},
                {name: 'Event 2 - Digital Plan', url: '', photos: [], videos: []},
                {name: 'Event 1 - Platform Idea', url: '', photos: [], videos: []}
            ]}
        ],
        url: '#2016-details'
    },
    '2015': {
        title: 'Sustainability Focus',
        description: 'Promoting cycling as eco-friendly transport solution.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['Cycle-to-work campaigns', 'Carbon footprint awareness', 'Green transport advocacy'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 160, events: ['Event 4 - Sustainable Year End', 'Event 3 - Green Transport', 'Event 2 - Eco Campaign', 'Event 1 - Carbon Awareness']},
            {month: 'Nov', rides: 4, cyclists: 155, events: ['Event 4 - Green Diwali', 'Event 3 - Eco Transport', 'Event 2 - Sustainable Festival', 'Event 1 - Carbon Reduction']},
            {month: 'Oct', rides: 4, cyclists: 150, events: ['Event 4 - Eco October', 'Event 3 - Green Advocacy', 'Event 2 - Sustainable Ride', 'Event 1 - Carbon Focus']}
        ],
        url: '#2015-details'
    },
    '2014': {
        title: 'Community Outreach',
        description: 'Expanded to multiple cycling groups and corporate partnerships.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['Multiple zone chapters', 'Corporate partnerships', 'Youth engagement programs'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 140, events: ['Event 4 - Outreach Year End', 'Event 3 - Corporate Partnership', 'Event 2 - Zone Expansion', 'Event 1 - Youth Program']},
            {month: 'Nov', rides: 4, cyclists: 135, events: ['Event 4 - Community Diwali', 'Event 3 - Corporate Tie-up', 'Event 2 - Zone Growth', 'Event 1 - Youth Engagement']},
            {month: 'Oct', rides: 4, cyclists: 130, events: ['Event 4 - Outreach October', 'Event 3 - Partnership Drive', 'Event 2 - Zone Development', 'Event 1 - Youth Focus']}
        ],
        url: '#2014-details'
    },
    '2013': {
        title: '5 Years Strong',
        description: 'Celebrating half a decade of environmental impact and community growth.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['5th Anniversary celebration', 'Media recognition', 'Community awards received'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 120, events: ['Event 4 - 5th Anniversary Celebration', 'Event 3 - Media Recognition', 'Event 2 - Community Awards', 'Event 1 - Milestone Achievement']},
            {month: 'Nov', rides: 4, cyclists: 115, events: ['Event 4 - Anniversary Preparation', 'Event 3 - Media Coverage', 'Event 2 - Award Ceremony', 'Event 1 - Recognition Drive']},
            {month: 'Oct', rides: 4, cyclists: 110, events: ['Event 4 - Milestone October', 'Event 3 - Media Attention', 'Event 2 - Award Nomination', 'Event 1 - Recognition Focus']}
        ],
        url: '#2013-details'
    },
    '2012': {
        title: 'Tree Plantation',
        description: 'Began large-scale tree planting drives across Bangalore.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['500+ saplings planted', 'Green corridor development', 'School environmental programs'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 100, events: ['Event 4 - Tree Year End', 'Event 3 - Green Corridor', 'Event 2 - School Program', 'Event 1 - Plantation Drive']},
            {month: 'Nov', rides: 4, cyclists: 95, events: ['Event 4 - Tree Festival', 'Event 3 - Green Development', 'Event 2 - School Outreach', 'Event 1 - Sapling Campaign']},
            {month: 'Oct', rides: 4, cyclists: 90, events: ['Event 4 - Plantation October', 'Event 3 - Corridor Planning', 'Event 2 - School Initiative', 'Event 1 - Tree Focus']}
        ],
        url: '#2012-details'
    },
    '2011': {
        title: 'Environmental Focus',
        description: 'Started lake cleaning initiatives and water conservation programs.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['First lake restoration project', 'Water conservation awareness', 'Collaboration with BBMP'],
        monthlyData: [
            {month: 'Dec', rides: 3, cyclists: 80, events: ['Event 3 - Lake Year End', 'Event 2 - Water Conservation', 'Event 1 - BBMP Collaboration']},
            {month: 'Nov', rides: 3, cyclists: 75, events: ['Event 3 - Lake Festival', 'Event 2 - Water Awareness', 'Event 1 - Government Partnership']},
            {month: 'Oct', rides: 3, cyclists: 70, events: ['Event 3 - Lake October', 'Event 2 - Water Focus', 'Event 1 - BBMP Meeting']}
        ],
        url: '#2011-details'
    },
    '2010': {
        title: 'Expanding Reach',
        description: 'More cyclists joining the movement with expanded activities.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['2nd Anniversary celebration', '100+ active cyclists', 'First inter-city cycling event', 'Partnership with local NGOs'],
        monthlyData: [
            {month: 'Dec', rides: 3, cyclists: 60, events: [
                {name: 'Event 3 - Expansion Year End', url: ''},
                {name: 'Event 2 - 2nd Anniversary Celebration', url: 'https://youtu.be/wf34jAWbX80?si=OxF8D-ZG_RVgdW6z'},
                {name: 'Event 1 - NGO Partnership', url: ''}
            ]},
            {month: 'Nov', rides: 3, cyclists: 55, events: ['Event 3 - Reach November', 'Event 2 - City Expansion', 'Event 1 - NGO Collaboration']},
            {month: 'Oct', rides: 3, cyclists: 50, events: ['Event 3 - Growth October', 'Event 2 - Inter-city Planning', 'Event 1 - Partnership Building']}
        ],
        url: '#2010-details'
    },
    '2009': {
        title: 'Growing Community',
        description: 'First year of regular cycling events and community building initiatives.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['1st Anniversary celebration', 'Weekly Sunday rides established', 'First 50 members milestone', 'Local park cleanup drives'],
        monthlyData: [
            {month: 'Dec', rides: 4, cyclists: 50, events: [
                {name: 'Event 4 - First Year End', url: ''},
                {name: 'Event 3 - 50 Members Milestone', url: ''},
                {name: 'Event 2 - 1st Anniversary Celebrations at Cubbon Park', url: 'https://youtu.be/8J6SG6529YM?si=vglcSD0eKe78edAn'},
                {name: 'Event 1 - Sunday Rides', url: ''}
            ]},
            {month: 'Nov', rides: 4, cyclists: 45, events: ['Event 4 - Community November', 'Event 3 - Member Growth', 'Event 2 - Cleanup Drive', 'Event 1 - Regular Rides']},
            {month: 'Oct', rides: 4, cyclists: 40, events: ['Event 4 - Growth October', 'Event 3 - Community Building', 'Event 2 - Park Focus', 'Event 1 - Sunday Establishment']}
        ],
        url: '#2009-details'
    },
    '2008': {
        title: 'The Beginning',
        description: 'Started with a vision to make Bangalore greener through cycling and environmental awareness.',
        image: 'assets/images/GGI_Campaign2008.jpg',
        events: ['First cycling group formation', 'Environmental awareness campaigns', 'Community outreach programs'],
        monthlyData: [
            {month: 'Dec', rides: 2, cyclists: 25, events: ['Event 2 - Year End Foundation', 'Event 1 - First Community Meet']},
            {month: 'Nov', rides: 2, cyclists: 20, events: ['Event 2 - Awareness Campaign', 'Event 1 - Group Formation']},
            {month: 'Oct', rides: 1, cyclists: 15, events: ['Event 1 - GoGreenIn Launch']},
            {month: 'Sep', rides: 1, cyclists: 12, events: ['Event 1 - Initial Planning']},
            {month: 'Aug', rides: 1, cyclists: 10, events: ['Event 1 - Concept Development']},
            {month: 'Jul', rides: 1, cyclists: 8, events: ['Event 1 - Vision Formation']},
            {month: 'Jun', rides: 1, cyclists: 6, events: ['Event 1 - Idea Discussion']},
            {month: 'May', rides: 1, cyclists: 5, events: ['Event 1 - Foundation Planning']},
            {month: 'Apr', rides: 1, cyclists: 4, events: ['Event 1 - Initial Concept']},
            {month: 'Mar', rides: 1, cyclists: 3, events: ['Event 1 - Vision Birth']},
            {month: 'Feb', rides: 1, cyclists: 2, events: ['Event 1 - Idea Formation']},
            {month: 'Jan', rides: 1, cyclists: 1, events: ['Event 1 - The Beginning']}
        ],
        url: '#2008-details'
    }
};

function openYearModal(year) {
    const data = yearData[year];
    if (!data) return;
    
    document.getElementById('modalYear').textContent = year;
    document.getElementById('modalTitle').textContent = data.title;
    document.getElementById('modalDescription').textContent = data.description;
    document.getElementById('modalImage').src = data.image;
    document.getElementById('modalImage').alt = `${year} - ${data.title}`;
    
    const eventsContainer = document.getElementById('modalEvents');
    eventsContainer.innerHTML = data.events.map(event => {
        if (event === '17th Anniversary celebration' && year === '2025') {
            return `<div class="modal-event-item"><a href="https://drive.google.com/drive/folders/1G30nMM-8f7A0kyYcdw6-KDJsxLUGGiHv" target="_blank" style="color: var(--primary); text-decoration: none;">${event}</a></div>`;
        }
        if (event === '2nd Anniversary celebration' && year === '2010') {
            return `<div class="modal-event-item"><a href="https://youtu.be/wf34jAWbX80?si=OxF8D-ZG_RVgdW6z" target="_blank" style="color: var(--primary); text-decoration: none;">${event}</a></div>`;
        }
        if (event === '1st Anniversary celebration' && year === '2009') {
            return `<div class="modal-event-item"><a href="https://youtu.be/8J6SG6529YM?si=vglcSD0eKe78edAn" target="_blank" style="color: var(--primary); text-decoration: none;">${event}</a></div>`;
        }
        return `<div class="modal-event-item">${event}</div>`;
    }).join('');
    
    // Add monthly data if available
    if (data.monthlyData && data.monthlyData.length > 0) {
        const monthlySection = `<div class="modal-monthly-section">
            <h4>Monthly Breakdown:</h4>
            ${data.monthlyData.map((monthData, index) => `
                <div class="modal-month-item">
                    <div class="month-header" onclick="toggleMonthEvents(${index})">
                        <span>${monthData.month}: ${monthData.rides} rides, ${monthData.cyclists} cyclists</span>
                        <span class="expand-arrow" id="arrow-${index}">▶</span>
                    </div>
                    <div class="month-events collapsed" id="month-events-${index}">
                        ${monthData.events.map(event => {
                            // Handle both string and object formats
                            let eventName, eventUrl, eventPhotos, eventVideos, youtubeVideos;
                            if (typeof event === 'string') {
                                eventName = event;
                                eventUrl = null;
                                eventPhotos = [];
                                eventVideos = [];
                                youtubeVideos = [];
                            } else {
                                eventName = event.name;
                                eventUrl = event.url;
                                eventPhotos = event.photos || [];
                                eventVideos = event.videos || [];
                                youtubeVideos = event.youtubeVideos || [];
                            }
                            
                            let eventHtml = '';
                            
                            // Create event display with optional link
                            if (eventUrl && eventUrl.trim() !== '') {
                                // Check if it's a dedicated ride page (ends with .html)
                                if (eventUrl.endsWith('.html')) {
                                    eventHtml += `<div class="event-detail"><a href="${eventUrl}" target="_blank" style="color: #00ff88; text-decoration: underline;">${eventName}</a></div>`;
                                } else {
                                    // External link (YouTube, Facebook, etc.)
                                    eventHtml += `<div class="event-detail"><a href="${eventUrl}" target="_blank" style="color: #00ff88; text-decoration: underline;">${eventName}</a></div>`;
                                }
                            } else {
                                eventHtml += `<div class="event-detail">${eventName}</div>`;
                            }
                            
                            // Add additional URL if available
                            if (event.additionalUrl && event.additionalUrl.trim() !== '') {
                                eventHtml += `<div class="event-detail"><a href="${event.additionalUrl}" target="_blank" style="color: #ff6b35; text-decoration: underline; font-size: 0.8rem;">📁 Photos Gallery</a></div>`;
                            }
                            
                            // Add photos if available
                            if (eventPhotos.length > 0) {
                                // Special styling for Ride 4, Ride 3, and Ride 2 buttons
                                const isSpecialRide = eventName.includes('Ride 4') || eventName.includes('Ride 3') || eventName.includes('Ride 2');
                                const buttonStyle = isSpecialRide 
                                    ? "background: linear-gradient(135deg, #ff6b35 0%, #ffa500 100%); color: #ffffff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin: 5px 0; font-weight: 700;"
                                    : "background: linear-gradient(135deg, #ff6b35 0%, #ffa500 100%); color: #ffffff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin: 5px 0; font-weight: 700;";
                                eventHtml += `<div class="event-media"><button onclick="showMediaPopup('${eventName.replace(/'/g, "\\'")}, this')" style="${buttonStyle}" data-photos='${JSON.stringify(eventPhotos)}' data-videos='${JSON.stringify(eventVideos)}'>View Photos & Videos (${eventPhotos.length + eventVideos.length})</button></div>`;
                            } else if (eventVideos.length > 0) {
                                const isSpecialRide = eventName.includes('Ride 4') || eventName.includes('Ride 3') || eventName.includes('Ride 2');
                                const buttonStyle = isSpecialRide 
                                    ? "background: linear-gradient(135deg, #ff6b35 0%, #ffa500 100%); color: #ffffff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin: 5px 0; font-weight: 700;"
                                    : "background: linear-gradient(135deg, #ff6b35 0%, #ffa500 100%); color: #ffffff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; margin: 5px 0; font-weight: 700;";
                                eventHtml += `<div class="event-media"><button onclick="showMediaPopup('${eventName.replace(/'/g, "\\'")}, this')" style="${buttonStyle}" data-photos='[]' data-videos='${JSON.stringify(eventVideos)}'>View Videos (${eventVideos.length})</button></div>`;
                            }
                            
                            return eventHtml;
                        }).join('')}
                    </div>
                </div>
            `).join('')}
        </div>`;
        eventsContainer.innerHTML += monthlySection;
    }
    
    document.getElementById('yearModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Store current year for "View Full Details" button
    window.currentModalYear = year;
}

function closeYearModal() {
    document.getElementById('yearModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function openInNewTab() {
    const year = window.currentModalYear;
    const data = yearData[year];
    if (data && data.url) {
        window.open(data.url, '_blank');
    }
}

function openImageFullscreen(imageSrc) {
    document.getElementById('fullscreenImage').src = imageSrc;
    document.getElementById('imageModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeImageModal() {
    document.getElementById('imageModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Media popup function
function showMediaPopup(eventName, button) {
    // Get button element if not passed
    if (!button) {
        button = event.target;
    }
    
    const photos = JSON.parse(button.getAttribute('data-photos') || '[]');
    const videos = JSON.parse(button.getAttribute('data-videos') || '[]');
    
    const modal = document.getElementById('mediaModal') || createMediaModal();
    const title = document.getElementById('mediaModalTitle');
    const content = document.getElementById('mediaModalContent');
    
    title.textContent = eventName;
    
    let mediaHtml = '';
    
    if (photos.length > 0) {
        mediaHtml += '<h4>Photos:</h4><div class="media-grid">';
        photos.forEach(photo => {
            mediaHtml += `<img src="${photo}" alt="Event Photo" style="width: 200px; height: 150px; object-fit: cover; margin: 5px; cursor: pointer; border-radius: 8px;" onclick="openImageFullscreen('${photo}')">`;
        });
        mediaHtml += '</div>';
    }
    
    if (videos.length > 0) {
        mediaHtml += '<h4>Videos:</h4><div class="media-grid">';
        videos.forEach(video => {
            mediaHtml += `<video controls style="width: 300px; height: 200px; margin: 5px; border-radius: 8px;"><source src="${video}" type="video/mp4">Your browser does not support the video tag.</video>`;
        });
        mediaHtml += '</div>';
    }
    
    content.innerHTML = mediaHtml;
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function createMediaModal() {
    const modal = document.createElement('div');
    modal.id = 'mediaModal';
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 90%; max-height: 90%; overflow-y: auto;">
            <div class="modal-header">
                <h2 id="mediaModalTitle"></h2>
                <span class="close" onclick="closeMediaModal()">&times;</span>
            </div>
            <div class="modal-body" id="mediaModalContent"></div>
        </div>
    `;
    document.body.appendChild(modal);
    return modal;
}

function closeMediaModal() {
    const modal = document.getElementById('mediaModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Newsletter Modal Functions
function openNewsletterModal() {
    document.getElementById('newsletterModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeNewsletterModal() {
    document.getElementById('newsletterModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Join Community Modal Functions
function showJoinOptions() {
    document.getElementById('joinModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeJoinModal() {
    document.getElementById('joinModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

function submitNewsletterForm(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        location: formData.get('location'),
        interests: formData.getAll('interests')
    };
    
    // Show loading state
    const submitBtn = event.target.querySelector('.newsletter-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    // Send to Google Apps Script
    fetch('YOUR_GOOGLE_APPS_SCRIPT_URL', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(result => {
        if (result.success) {
            submitBtn.textContent = 'Thank You! ✓';
            submitBtn.style.background = '#28a745';
            
            // Close modal after 2 seconds
            setTimeout(() => {
                closeNewsletterModal();
                // Reset form
                event.target.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.background = 'var(--primary)';
                submitBtn.disabled = false;
            }, 2000);
        } else {
            throw new Error('Submission failed');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        submitBtn.textContent = 'Error - Try Again';
        submitBtn.style.background = '#dc3545';
        submitBtn.disabled = false;
        
        // Reset after 3 seconds
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = 'var(--primary)';
        }, 3000);
    });
}

// Close modals when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('yearModal');
    const imageModal = document.getElementById('imageModal');
    const mediaModal = document.getElementById('mediaModal');
    const newsletterModal = document.getElementById('newsletterModal');
    const joinModal = document.getElementById('joinModal');
    
    if (event.target === modal) {
        closeYearModal();
    }
    
    if (event.target === imageModal) {
        closeImageModal();
    }
    
    if (event.target === mediaModal) {
        closeMediaModal();
    }
    
    if (event.target === newsletterModal) {
        closeNewsletterModal();
    }
    
    if (event.target === joinModal) {
        closeJoinModal();
    }
}

// Toggle month events in modal
function toggleMonthEvents(monthIndex) {
    const eventsDiv = document.getElementById(`month-events-${monthIndex}`);
    const arrow = document.getElementById(`arrow-${monthIndex}`);
    
    if (eventsDiv.classList.contains('collapsed')) {
        eventsDiv.classList.remove('collapsed');
        arrow.textContent = '▼';
    } else {
        eventsDiv.classList.add('collapsed');
        arrow.textContent = '▶';
    }
}

// Load 2025 data when page loads
document.addEventListener('DOMContentLoaded', () => {
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    const themeIcon = document.querySelector('.theme-icon');
    
    if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
    
    // Load latest ride automatically
    loadLatestRide();
    
    console.log('2025 data loaded with your latest updates');
});

// Function to load latest ride automatically
function loadLatestRide() {
    // Get the most recent year with data
    const years = Object.keys(yearData).sort((a, b) => b - a);
    
    for (const year of years) {
        const data = yearData[year];
        if (data.monthlyData && data.monthlyData.length > 0) {
            // Get first month with events
            const monthData = data.monthlyData[0];
            if (monthData.events && monthData.events.length > 0) {
                const latestEvent = monthData.events[0];
                
                // Extract event details
                let eventName, eventPhotos, eventUrl;
                if (typeof latestEvent === 'string') {
                    eventName = latestEvent;
                    eventPhotos = [];
                    eventUrl = '';
                } else {
                    eventName = latestEvent.name;
                    eventPhotos = latestEvent.photos || [];
                    eventUrl = latestEvent.url || '';
                }
                
                // Update header
                const headerDiv = document.querySelector('#latest-updates-feed .instagram-header .instagram-header-text > div:first-child');
                if (headerDiv) {
                    headerDiv.innerHTML = `
                        <h3>${eventName}</h3>
                        <p style="font-size: 12px; color: #666; margin: 5px 0 0 0;">${monthData.month} ${year} • ${monthData.cyclists} Cyclists</p>
                    `;
                }
                
                // Update images
                const imagesContainer = document.getElementById('latest-updates-images');
                if (imagesContainer && eventPhotos.length > 0) {
                    imagesContainer.innerHTML = eventPhotos.slice(0, 6).map((photo, index) => `
                        <div class="instagram-item">
                            <div class="instagram-photo-wrap">
                                <a class="instagram-photo" href="#" onclick="${index === 0 ? `openYearModal('${year}')` : `openImageFullscreen('${photo}')`}">
                                    <img decoding="async" src="${photo}" alt="${eventName}" class="instagram-image">
                                    <div class="instagram-overlay">
                                        <div class="instagram-icon">${index === 0 ? '🚴' : '📷'}</div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    `).join('');
                }
                
                // Update button
                const button = document.querySelector('#latest-updates-feed .instagram-header button');
                if (button) {
                    button.setAttribute('onclick', `openYearModal('${year}')`);
                }
                
                break;
            }
        }
    }
}

// Animated counter
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    }
    
    updateCounter();
}

// Intersection Observer for animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Animate counters
            if (entry.target.classList.contains('number') || entry.target.classList.contains('impact-number')) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
            }
            
            // Add animation class
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.2 });

// Initialize animations
document.addEventListener('DOMContentLoaded', () => {
    // Observe counters
    document.querySelectorAll('.number, .impact-number').forEach(el => {
        observer.observe(el);
    });
    
    // Observe cards for entrance animations
    document.querySelectorAll('.video-card, .timeline-item, .activity-card, .impact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});

// Loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s ease';
