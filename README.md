
## 🚗 Car Hub – Car Showcase
 
A modern car catalogue built with **Next.js** and **TypeScript**. Search cars by manufacturer and model, filter by year and fuel type, and open any car to see its photos from different angles and its full fuel-economy specs. All car data is fetched live from public APIs.

## 🚀 Features

- **Live car data** – cars and specs are fetched from an API, not hardcoded
- **Search** by manufacturer (searchable dropdown of 40+ brands) and model
- **Filters** for model year (2018–2026) and fuel type (gas / electricity)
- **Show More** button that loads more cars, 10 at a time
- **Car cards** with the car image, estimated rental price per day, transmission, drive type and MPG
- **Car details popup** with an image gallery (front, side, rear views) and the full spec list: city and combined MPG, class, cylinders, engine size, drive and fuel type
- **Fast pages** – API responses are cached on the server for 24 hours
- **Friendly empty and error states** if no cars match or an API is unavailable
- **Responsive design** for mobile, tablet and desktop

## 🛠️ Tech Stack
 
| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI components | Headless UI |
| Images | `next/image` |
| Data | [FuelEconomy.gov API](https://www.fueleconomy.gov/feg/ws/index.shtml) (free, no key needed) |
| Car photos | [Car Images API](https://carimagesapi.com) |
| Deployment | Vercel |

## 📸 Screenshots

### Homepage
![CarHub HomePage](./screenshots/HomePage2.png)

## 🌐 Live Demo

[https://carhub.vercel.app](https://car-hub-six-gold.vercel.app/)


## 👤 Author

**Syed Taha Bukhari**

- GitHub: [@Taha-bukhari](https://github.com/Taha-bukhari)
- LinkedIn: [My LinkedIn Profile](https://linkedin.com/in/tahabukhari-a512702a8)
- Email: tahabukhari175@gmail.com
