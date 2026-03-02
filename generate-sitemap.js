// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, getDocs, query, where } from "firebase/firestore";
// import dotenv from "dotenv";
// import { SitemapStream, streamToPromise } from "sitemap";
// import fs from "fs";
// import path from "path";

// dotenv.config();

// // Firebase configuration
// const firebaseConfig = {
//   apiKey: process.env.VITE_FIREBASE_API_KEY,
//   authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
//   projectId: process.env.VITE_FIREBASE_PROJECT_ID,
//   storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
//   messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
//   appId: process.env.VITE_FIREBASE_APP_ID,
//   measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID,
// };

// // Initialize Firebase app
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// // Function to fetch slugs from Firestore based on categoryId
// const fetchSlugs = async (categoryId) => {
//   try {
//     console.log(`Fetching slugs from Firebase for category: ${categoryId}...`);

//     // Fetch posts only for the given categoryId
//     const postsQuery = query(collection(db, "posts"), where("categoryId", "==", "aquaclue" ));
//     const querySnapshot = await getDocs(postsQuery);

//     const slugs = [];
//     querySnapshot.forEach((doc) => {
//       const data = doc.data();
//       if (data.slug) {
//         console.log("Found slug:", data.slug);
//         slugs.push(data.slug);
//       }
//     });
//     console.log("Slugs fetched from Firestore:", slugs);
//     return slugs;
//   } catch (error) {
//     console.error("Error fetching slugs: ", error);
//     return [];
//   }
// };

// const generateSitemap = async () => {
//   const categoryId = "aquaclue-com"; 

//   console.log("Starting sitemap generation...");
//   const slugs = await fetchSlugs(categoryId);

//   if (slugs.length === 0) {
//     console.log("No posts found in Firestore for category:", categoryId);
//     return;
//   }

//   console.log("Slugs fetched:", slugs);

//   const sitemapStream = new SitemapStream({ hostname: "https://aquaclue.com" });

//   // Define static routes - remove parameterized ones
//   const staticRoutes = [
//     "/",
//     "/about",
//     "/services",
//     "/shop",
//     "/blog",
//     "/contact",
  
//   ];

//   staticRoutes.forEach((route) => {
//     console.log(`Adding static route to sitemap: ${route}`);
//     sitemapStream.write({ url: route, changefreq: "daily", priority: 0.8 });
//   });

//   // Add dynamic blog slugs to the sitemap
//   slugs.forEach((slug) => {
//     console.log(`Adding slug to sitemap: /post/${slug}`);
//     sitemapStream.write({ url: `/post/${slug}`, changefreq: "daily", priority: 0.7 });
//   });

//   sitemapStream.end();

//   const outputPath = path.join(process.cwd(), "public", "sitemap.xml");
//   try {
//     const sitemap = await streamToPromise(sitemapStream);
//     fs.writeFileSync(outputPath, sitemap.toString(), "utf8");
//     console.log("Sitemap generated successfully at:", outputPath);
//   } catch (error) {
//     console.error("Error generating sitemap:", error);
//   }
// };

// export default generateSitemap;


import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, query, where } from "firebase/firestore";
import dotenv from "dotenv";
import { SitemapStream, streamToPromise } from "sitemap";
import fs from "fs";
import path from "path";

dotenv.config();

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.VITE_FIREBASE_APP_ID,
  measurementId: process.env.VITE_FIREBASE_MEASUREMENT_ID,
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Function to fetch slugs from Firestore based on categoryId
const fetchSlugs = async (categoryId) => {
  try {
    console.log(`Fetching slugs from Firebase for category: ${categoryId}...`);

    // Only published posts
    const postsQuery = query(
      collection(db, "posts"),
      where("categoryId", "==", categoryId),
      where("published", "==", true) // skip drafts
    );

    const querySnapshot = await getDocs(postsQuery);

    const slugs = [];
    querySnapshot.forEach((doc) => {
      const data = doc.data();
      if (data.slug) {
        slugs.push({
          slug: data.slug,
          updatedAt: data.updatedAt ? data.updatedAt.toDate() : new Date(),
        });
      }
    });

    console.log("Slugs fetched from Firestore:", slugs.map(s => s.slug));
    return slugs;
  } catch (error) {
    console.error("Error fetching slugs: ", error);
    return [];
  }
};

const generateSitemap = async () => {
  const categoryId = "aquaclue";

  console.log("Starting sitemap generation...");
  const slugs = await fetchSlugs(categoryId);

  const sitemapStream = new SitemapStream({ hostname: "https://aquaclue.com" });

  // Static routes
  const staticRoutes = [
    { url: "/", priority: 1.0, changefreq: "daily" },
    { url: "/about/", priority: 0.8, changefreq: "weekly" },
    { url: "/services/", priority: 0.8, changefreq: "weekly" },
    { url: "/shop/", priority: 0.7, changefreq: "weekly" },
    { url: "/blog/", priority: 0.7, changefreq: "daily" },
    { url: "/contact/", priority: 0.6, changefreq: "monthly" },
  ];

  staticRoutes.forEach((route) => {
    sitemapStream.write({
      url: route.url,
      changefreq: route.changefreq,
      priority: route.priority,
      lastmod: new Date().toISOString(),
    });
    console.log(`Added static route: ${route.url}`);
  });

  // Add dynamic blog slugs
  slugs.forEach(({ slug, updatedAt }) => {
    const url = `/post/${slug}/`;
    sitemapStream.write({
      url,
      changefreq: "weekly",
      priority: 0.7,
      lastmod: updatedAt.toISOString(),
    });
    console.log(`Added dynamic post: ${url}`);
  });

  sitemapStream.end();

  // Output sitemap
  const outputPath = path.join(process.cwd(), "public", "sitemap.xml");
  try {
    const sitemap = await streamToPromise(sitemapStream);
    fs.writeFileSync(outputPath, sitemap.toString(), "utf8");
    console.log("✅ Sitemap generated successfully at:", outputPath);
  } catch (error) {
    console.error("Error generating sitemap:", error);
  }
};

export default generateSitemap;
