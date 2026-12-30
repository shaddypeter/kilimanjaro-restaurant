/*
  MENU CONTENT MAINTENANCE:
  Replace illustrative dish names, descriptions, images and prices with the
  restaurant-approved menu before launch. Prices are in KSh.
  Set available:false for temporarily unavailable dishes.
*/
window.MENU_ITEMS = [
  { id:"nyama-choma", name:"Nyama Choma", category:"Local Cuisine", description:"Kenyan-style grilled meat, served with kachumbari and your choice of accompaniment.", price:850, available:true, image:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=82", tag:"Guest favourite" },
  { id:"beef-stew", name:"Beef Stew & Ugali", category:"Main Meals", description:"Slow-simmered beef stew with a generous serving of ugali and seasonal greens.", price:550, available:true, image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=82" },
  { id:"pilau", name:"Swahili Beef Pilau", category:"Local Cuisine", description:"Fragrant spiced rice with tender beef and a fresh tomato-onion kachumbari.", price:500, available:true, image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=900&q=82" },
  { id:"chicken", name:"Grilled Chicken", category:"Main Meals", description:"Well-seasoned grilled chicken served with a choice of side.", price:750, available:true, image:"https://images.unsplash.com/photo-1532634896-26909d0d4b0a?auto=format&fit=crop&w=900&q=82" },
  { id:"chapati-beans", name:"Chapati & Beans", category:"Local Cuisine", description:"Soft chapati paired with hearty beans in a rich, savoury sauce.", price:300, available:true, image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=82" },
  { id:"breakfast", name:"Classic Breakfast", category:"Breakfast", description:"A satisfying breakfast plate to start the day right.", price:400, available:true, image:"https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=82" },
  { id:"samosa", name:"Beef Samosas", category:"Snacks", description:"Crisp pastry parcels with a savoury filling.", price:150, available:true, image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=82" },
  { id:"fresh-juice", name:"Fresh Juice", category:"Drinks", description:"A refreshing seasonal fruit juice.", price:180, available:true, image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=82" },
  { id:"tea", name:"Kenyan Tea", category:"Drinks", description:"A comforting cup of freshly prepared tea.", price:100, available:false, image:"https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=900&q=82" },
  { id:"fruit-cup", name:"Seasonal Fruit Cup", category:"Desserts", description:"A light and refreshing selection of seasonal fruit.", price:220, available:true, image:"https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=900&q=82" }
];

window.PROMOTIONS = [
  { id:"lunch-combo", title:"The Lunch Table", eyebrow:"FEATURED OFFER", description:"A satisfying lunch combination made for a proper midday break.", priceLabel:"", validity:"", image:"https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85", cta:"Ask about this offer" },
  { id:"family-meal", title:"Gather Around", eyebrow:"FAMILY SPECIAL", description:"A sharing-style meal made for friends and family.", priceLabel:"", validity:"", image:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85", cta:"Order via WhatsApp" },
  { id:"midweek", title:"Midweek Treat", eyebrow:"WEEKLY SPECIAL", description:"A rotating special to make the middle of the week feel a little better.", priceLabel:"", validity:"", image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85", cta:"Explore the menu" }
];

// SITE MAINTENANCE: Confirm dishes, KSh prices, offer combinations, discounts, dates and availability with the restaurant before launch.
