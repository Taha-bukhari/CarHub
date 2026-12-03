// import { CarProps, FilterProps } from "@/types";

// export const calculateCarRent = (city_mpg: number, year: number) => {
//   const basePricePerDay = 50; // Base rental price per day in dollars
//   const mileageFactor = 0.1; // Additional rate per mile driven
//   const ageFactor = 0.05; // Additional rate per year of vehicle age

//   // Calculate additional rate based on mileage and age
//   const mileageRate = city_mpg * mileageFactor;
//   const ageRate = (new Date().getFullYear() - year) * ageFactor;

//   // Calculate total rental rate per day
//   const rentalRatePerDay = basePricePerDay + mileageRate + ageRate;

//   return rentalRatePerDay.toFixed(0);
// };

// export const updateSearchParams = (type: string, value: string) => {
//   // Get the current URL search params
//   const searchParams = new URLSearchParams(window.location.search);

//   // Set the specified search parameter to the given value
//   searchParams.set(type, value);

//   // Build the new URL with the updated search params
//   const newPathname = `${window.location.pathname}?${searchParams.toString()}`;

//   return newPathname;
// };

// export const deleteSearchParams = (type: string) => {
//   // Get the current URL search params
//   const newSearchParams = new URLSearchParams(window.location.search);

//   // Delete the specified search parameter
//   newSearchParams.delete(type.toLocaleLowerCase());

//   // Build the new URL without the deleted search param
//   const newPathname = `${window.location.pathname}?${newSearchParams.toString()}`;

//   return newPathname;
// };

// // ---------------------------------------------------------------------------
// // Car data from RapidAPI: "Cars by API-Ninjas"
// // ---------------------------------------------------------------------------

// // RapidAPI's free plan replaces premium fields with a text message (and "limit" is premium-only).
// // These helpers turn that text into safe values so the page never shows NaN.
// const toNumber = (value: unknown) => {
//   const n = Number(value);
//   return Number.isFinite(n) ? n : 0;
// };

// const toText = (value: unknown) =>
//   typeof value === "string" && !value.toLowerCase().includes("premium subscribers") ? value : "";

// const normalizeCar = (raw: Record<string, unknown>): CarProps => ({
//   city_mpg: toNumber(raw.city_mpg),
//   class: toText(raw.class),
//   combination_mpg: toNumber(raw.combination_mpg),
//   cylinders: toNumber(raw.cylinders),
//   displacement: toNumber(raw.displacement),
//   drive: toText(raw.drive),
//   fuel_type: toText(raw.fuel_type),
//   highway_mpg: toNumber(raw.highway_mpg),
//   make: toText(raw.make),
//   model: toText(raw.model),
//   transmission: toText(raw.transmission),
//   year: toNumber(raw.year),
// });

// export async function fetchCars(filters: FilterProps): Promise<CarProps[]> {
//   const { manufacturer, year, model, limit, fuel } = filters;

//   // Headers required by RapidAPI (key comes from .env)
//   const headers: HeadersInit = {
//     "X-RapidAPI-Key": process.env.NEXT_PUBLIC_RAPID_API_KEY || "",
//     "X-RapidAPI-Host": "cars-by-api-ninjas.p.rapidapi.com",
//   };

//   // Build the URL, skipping empty filters
//   const buildUrl = (withLimit: boolean) => {
//     const params = new URLSearchParams();
//     if (manufacturer) params.append("make", manufacturer);
//     if (year) params.append("year", `${year}`);
//     if (model) params.append("model", model);
//     if (fuel) params.append("fuel_type", fuel.toLowerCase());
//     if (withLimit && limit) params.append("limit", `${limit}`);
//     return `https://cars-by-api-ninjas.p.rapidapi.com/v1/cars?${params.toString()}`;
//   };

//   // Cache each response for an hour so your RapidAPI monthly quota lasts longer
//   const requestOptions = {
//     headers,
//     next: { revalidate: 60 * 60 },
//   } as RequestInit & { next?: { revalidate?: number } };

//   let response = await fetch(buildUrl(true), requestOptions);

//   // Free plan: "limit" is premium-only (HTTP 400), so ask again without it
//   if (response.status === 400) {
//     const message = await response.text();
//     if (message.toLowerCase().includes("limit")) {
//       response = await fetch(buildUrl(false), requestOptions);
//     } else {
//       console.error("fetchCars failed:", 400, message);
//       return [];
//     }
//   }

//   // Bad key, quota used up, etc.: don't crash the page
//   if (!response.ok) {
//     console.error("fetchCars failed:", response.status, await response.text());
//     return [];
//   }

//   const result = await response.json();
//   if (!Array.isArray(result)) return [];

//   return result.map(normalizeCar).slice(0, Number(limit) || 10);
// }

// // Camera angles: the tutorial's numeric angles ("29", "33", "13") don't exist in the Car Images API.
// // To get different angles, fill this in with the names from the "Camera angles" page of its docs,
// // for example: { "29": "front-left", "33": "side-left", "13": "rear" }
// const viewByAngle: Record<string, string> = {};

// // Image from the Car Images API (carimagesapi.com)
// export const generateCarImageUrl = (car: CarProps, angle?: string) => {
//   const url = new URL("https://carimagesapi.com/image");
//   const { make, model, year } = car;

//   url.searchParams.append("make", make);
//   url.searchParams.append("model", model);
//   url.searchParams.append("year", `${year}`);
//   if (angle && viewByAngle[angle]) url.searchParams.append("view", viewByAngle[angle]);
//   url.searchParams.append("key", process.env.NEXT_PUBLIC_CAR_IMAGES_API_KEY || "");

//   return url.toString();
// };

// ...........................................................

// import { VehiclesDB } from "@vehiclesdb/client";
// import { CarProps, FilterProps } from "@/types";
// import { manufacturers } from "@/constants";

// export const calculateCarRent = (city_mpg: number, year: number) => {
//   const basePricePerDay = 50; // Base rental price per day in dollars
//   const mileageFactor = 0.1; // Additional rate per mile driven
//   const ageFactor = 0.05; // Additional rate per year of vehicle age

//   // Calculate additional rate based on mileage and age
//   const mileageRate = city_mpg * mileageFactor;
//   const ageRate = (new Date().getFullYear() - year) * ageFactor;

//   // Calculate total rental rate per day
//   const rentalRatePerDay = basePricePerDay + mileageRate + ageRate;

//   return rentalRatePerDay.toFixed(0);
// };

// export const updateSearchParams = (type: string, value: string) => {
//   // Get the current URL search params
//   const searchParams = new URLSearchParams(window.location.search);

//   // Set the specified search parameter to the given value
//   searchParams.set(type, value);

//   // Build the new URL with the updated search params
//   const newPathname = `${window.location.pathname}?${searchParams.toString()}`;

//   return newPathname;
// };

// export const deleteSearchParams = (type: string) => {
//   // Get the current URL search params
//   const newSearchParams = new URLSearchParams(window.location.search);

//   // Delete the specified search parameter
//   newSearchParams.delete(type.toLocaleLowerCase());

//   // Build the new URL without the deleted search param
//   const newPathname = `${window.location.pathname}?${newSearchParams.toString()}`;

//   return newPathname;
// };

// // ---------------------------------------------------------------------------
// // Car list from VehiclesDB (https://vehiclesdb.com)
// // The SDK downloads VehiclesDB's open dataset once (no API key needed) and keeps it in memory.
// // VehiclesDB has makes, models and body types. It has NO mpg, transmission, drive or fuel data.
// // ---------------------------------------------------------------------------
// const vehiclesDB = new VehiclesDB();

// type VdbMake = { slug: string; name: string };
// type VdbModel = { id: string; name: string; bodyType?: string | null; globalDecile?: number | null };

// // Lower decile = more popular model (1 = most popular); models without a value go last
// const popularity = (m: VdbModel) => m.globalDecile ?? 99;

// export async function fetchCars(filters: FilterProps): Promise<CarProps[]> {
//   const { manufacturer, year, model, limit } = filters;

//   const wantedYear = Number(year) || 2022; // VehiclesDB has no per-year data, so this is just a label
//   const wantedLimit = Number(limit) || 10;
//   const makeQuery = (manufacturer || "").trim();
//   const modelQuery = (model || "").trim().toLowerCase();

//   try {
//     const makes = (await vehiclesDB.makes({ kind: "car" })) as unknown as VdbMake[];
//     const makeNameBySlug = new Map(makes.map((m) => [m.slug, m.name]));

//     // Which makes to look at: the one typed in the search bar, otherwise your list of popular makes
//     const makeNames = makeQuery ? [makeQuery] : manufacturers;

//     // Each make's models, most popular first
//     const modelLists = await Promise.all(
//       makeNames.map(async (name) => {
//         const models = (await vehiclesDB.models(name, { kind: "car" })) as unknown as VdbModel[];
//         return [...models]
//           .filter((m) => !modelQuery || m.name.toLowerCase().includes(modelQuery))
//           .sort((a, b) => popularity(a) - popularity(b) || a.name.localeCompare(b.name));
//       })
//     );

//     // Mix the makes together: each make's most popular model first, then each make's second, ...
//     const mixed: VdbModel[] = [];
//     const longest = Math.max(0, ...modelLists.map((list) => list.length));
//     for (let i = 0; i < longest; i++) {
//       for (const list of modelLists) {
//         if (list[i]) mixed.push(list[i]);
//       }
//     }

//     return mixed.slice(0, wantedLimit).map((m) => {
//       const makeSlug = m.id.split("/")[1] || "";
//       return {
//         city_mpg: 0,
//         class: m.bodyType || "",
//         combination_mpg: 0,
//         cylinders: 0,
//         displacement: 0,
//         drive: "",
//         fuel_type: "",
//         highway_mpg: 0,
//         make: makeNameBySlug.get(makeSlug) || makeSlug,
//         model: m.name,
//         transmission: "",
//         year: wantedYear,
//       };
//     });
//   } catch (error) {
//     console.error("fetchCars (VehiclesDB) failed:", error);
//     return [];
//   }
// }

// // Camera angles: the tutorial's numeric angles ("29", "33", "13") don't exist in the Car Images API.
// // To get different angles, fill this in with the names from the "Camera angles" page of its docs,
// // for example: { "29": "front-left", "33": "side-left", "13": "rear" }
// const viewByAngle: Record<string, string> = {};

// // Image from the Car Images API (carimagesapi.com)
// export const generateCarImageUrl = (car: CarProps, angle?: string) => {
//   const url = new URL("https://carimagesapi.com/image");
//   const { make, model, year } = car;

//   url.searchParams.append("make", make);
//   url.searchParams.append("model", model);
//   url.searchParams.append("year", `${year}`);
//   if (angle && viewByAngle[angle]) url.searchParams.append("view", viewByAngle[angle]);
//   url.searchParams.append("key", process.env.NEXT_PUBLIC_CAR_IMAGES_API_KEY || "");

//   return url.toString();
// };
////////////////////////////////////////////////////////////////

import { CarProps, FilterProps } from "@/types";

export const calculateCarRent = (city_mpg: number, year: number) => {
  const basePricePerDay = 50; // Base rental price per day in dollars
  const mileageFactor = 0.1; // Additional rate per mile driven
  const ageFactor = 0.05; // Additional rate per year of vehicle age

  // Calculate additional rate based on mileage and age
  const mileageRate = city_mpg * mileageFactor;
  const ageRate = (new Date().getFullYear() - year) * ageFactor;

  // Calculate total rental rate per day
  const rentalRatePerDay = basePricePerDay + mileageRate + ageRate;

  return rentalRatePerDay.toFixed(0);
};

export const updateSearchParams = (type: string, value: string) => {
  // Get the current URL search params
  const searchParams = new URLSearchParams(window.location.search);

  // Set the specified search parameter to the given value
  searchParams.set(type, value);

  // Build the new URL with the updated search params
  const newPathname = `${window.location.pathname}?${searchParams.toString()}`;

  return newPathname;
};

export const deleteSearchParams = (type: string) => {
  // Get the current URL search params
  const newSearchParams = new URLSearchParams(window.location.search);

  // Delete the specified search parameter
  newSearchParams.delete(type.toLocaleLowerCase());

  // Build the new URL without the deleted search param
  const newPathname = `${window.location.pathname}?${newSearchParams.toString()}`;

  return newPathname;
};

// ---------------------------------------------------------------------------
// Car data from the FuelEconomy.gov API (free US government API, no API key needed)
// It has: city/highway/combined MPG, transmission, drive, fuel type, cylinders, engine size, class.
// Docs: https://www.fueleconomy.gov/feg/ws/index.shtml
// ---------------------------------------------------------------------------
const EPA_API = "https://www.fueleconomy.gov/ws/rest";

type MenuItem = { text: string; value: string };
type MenuResponse = { menuItem?: MenuItem | MenuItem[] };

type EpaVehicle = {
  year?: number | string;
  make?: string;
  model?: string;
  city08?: number | string;
  highway08?: number | string;
  comb08?: number | string;
  cylinders?: number | string;
  displ?: number | string;
  drive?: string;
  trany?: string;
  VClass?: string;
  fuelType1?: string;
  fuelType?: string;
};

// One GET request to the API. Returns null (and logs) if anything goes wrong.
async function epaGet<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch(`${EPA_API}${path}`, {
      headers: { Accept: "application/json" },
      // This data rarely changes, so let Next.js cache it for a day (makes the page fast)
      next: { revalidate: 60 * 60 * 24 },
    } as RequestInit & { next?: { revalidate?: number } });

    if (!response.ok) {
      console.error("FuelEconomy API failed:", response.status, path);
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error("FuelEconomy API error:", path, error);
    return null;
  }
}

// The API's menu endpoints return a list of { text, value } items.
// With only one result the API sends a single object instead of a list, so we normalise it.
async function getMenu(path: string): Promise<MenuItem[]> {
  const data = await epaGet<MenuResponse>(path);
  const items = data?.menuItem;
  if (!items) return [];
  return Array.isArray(items) ? items : [items];
}

// Runs async work on a list in small groups so we don't fire 50 requests at once
async function inBatches<T, R>(items: T[], size: number, work: (item: T) => Promise<R>): Promise<R[]> {
  const results: R[] = [];
  for (let i = 0; i < items.length; i += size) {
    const group = await Promise.all(items.slice(i, i + size).map(work));
    results.push(...group);
  }
  return results;
}

// Converts the API's vehicle record into the CarProps shape used by your components
function toCarProps(v: EpaVehicle): CarProps {
  const fuelText = (v.fuelType1 || v.fuelType || "").toLowerCase();
  const driveText = (v.drive || "").toLowerCase();

  let drive = driveText;
  if (driveText.includes("front")) drive = "fwd";
  else if (driveText.includes("rear")) drive = "rwd";
  else if (driveText.includes("4-wheel")) drive = "4wd";
  else if (driveText.includes("all")) drive = "awd";

  return {
    city_mpg: Number(v.city08) || 0,
    class: v.VClass || "",
    combination_mpg: Number(v.comb08) || 0,
    cylinders: Number(v.cylinders) || 0,
    displacement: Number(v.displ) || 0,
    drive,
    fuel_type: fuelText.includes("electric") ? "electricity" : fuelText.includes("diesel") ? "diesel" : "gas",
    highway_mpg: Number(v.highway08) || 0,
    make: v.make || "",
    model: v.model || "",
    transmission: (v.trany || "").toLowerCase().startsWith("manual") ? "m" : "a",
    year: Number(v.year) || 0,
  };
}

export async function fetchCars(filters: FilterProps): Promise<CarProps[]> {
  const { manufacturer, year, model, limit, fuel } = filters;

  const wantedYear = Number(year) || 2022;
  const wantedLimit = Number(limit) || 10;
  const makeQuery = (manufacturer || "").trim().toLowerCase();
  const modelQuery = (model || "").trim().toLowerCase();
  const fuelQuery = (fuel || "").trim().toLowerCase();

  // The fuel filter can only be applied after loading each car, so look at more cars when it's on
  const candidateCount = fuelQuery ? Math.min(wantedLimit * 3, 60) : wantedLimit;

  // 1. All makes that have cars in this year
  const allMakes = await getMenu(`/vehicle/menu/make?year=${wantedYear}`);
  const selectedMakes = makeQuery
    ? allMakes.filter((m) => m.value.toLowerCase().includes(makeQuery))
    : allMakes;

  // 2. Models for those makes
  //    - make or model typed in the search bar: look through all matching makes
  //    - nothing typed: take just enough makes to fill the page (one car per make)
  const searching = Boolean(makeQuery || modelQuery);
  const makesToScan = searching ? selectedMakes : selectedMakes.slice(0, candidateCount);

  const modelLists = await inBatches(makesToScan, 10, async (make) => {
    const models = await getMenu(
      `/vehicle/menu/model?year=${wantedYear}&make=${encodeURIComponent(make.value)}`
    );
    return models.map((m) => ({ make: make.value, model: m.value }));
  });

  let pairs = searching
    ? modelLists.flat().filter((p) => !modelQuery || p.model.toLowerCase().includes(modelQuery))
    : modelLists.map((list) => list[0]).filter(Boolean);

  pairs = pairs.slice(0, candidateCount);

  // 3. For each make/model get its first configuration, then that vehicle's full record
  const vehicles = await inBatches(pairs, 10, async ({ make, model: modelName }) => {
    const options = await getMenu(
      `/vehicle/menu/options?year=${wantedYear}&make=${encodeURIComponent(make)}&model=${encodeURIComponent(modelName)}`
    );
    if (options.length < 1) return null;
    return epaGet<EpaVehicle>(`/vehicle/${options[0].value}`);
  });

  // 4. Convert, apply the fuel filter and return only as many cars as requested
  return vehicles
    .filter((v): v is EpaVehicle => Boolean(v))
    .map(toCarProps)
    .filter((car) => !fuelQuery || car.fuel_type === fuelQuery)
    .slice(0, wantedLimit);
}

// This API's model names can end with drive or body words ("Grand Cherokee 4WD", "Civic Sedan").
// Remove them so the Car Images search finds the model.
const cleanModelForImage = (model: string) =>
  model
    .replace(/\b(2wd|4wd|awd|fwd|rwd|4x4|4matic|xdrive|quattro|sedan|coupe|convertible|wagon|hatchback|pickup|hybrid|phev)\b/gi, "")
    .replace(/\s+/g, " ")
    .trim() || model;

// Car Images API camera angles (the "view" parameter):
// front34 (default 3/4 front), front34-r, front, side, side-r, rear34, rear34-r, rear
const validViews = ["front34", "front34-r", "front", "side", "side-r", "rear34", "rear34-r", "rear"];

// The tutorial's car details popup asks for the angles "29", "33" and "13".
// Here is the angle each one becomes. Change the names on the right to use other angles.
const viewByAngle: Record<string, string> = {
  "29": "side", // small image 1: side
  "33": "rear34", // small image 2: 3/4 rear
  "13": "rear", // small image 3: straight rear
};

// Image from the Car Images API (carimagesapi.com)
export const generateCarImageUrl = (car: CarProps, angle?: string) => {
  const url = new URL("https://carimagesapi.com/image");
  const { make, model, year } = car;

  url.searchParams.append("make", make);
  url.searchParams.append("model", cleanModelForImage(model));
  url.searchParams.append("year", `${year}`);

  // No angle = the API's default 3/4 front view. You can also pass a view name directly, e.g. "side".
  const view = angle ? viewByAngle[angle] ?? (validViews.includes(angle) ? angle : undefined) : undefined;
  if (view) url.searchParams.append("view", view);

  url.searchParams.append("key", process.env.NEXT_PUBLIC_CAR_IMAGES_API_KEY || "");

  return url.toString();
};