import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
import { restaurantList, mockMenuData } from "../utils/mockData";

const CDN_IMG_URL = "https://media-assets.swiggy.com/swiggy/image/upload/";

function RestaurantMenuPage() {
  const dispatch = useDispatch();
  const { id, resId } = useParams();
  const routeId = id || resId;
  // If no ID or dummy "1234", default to "981134" (Gochick)
  const restaurantId = !routeId || routeId === "1234" ? "981134" : routeId;

  const [restaurantInfo, setRestaurantInfo] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vegOnly, setVegOnly] = useState(false);

  useEffect(() => {
    fetchRestaurantMenu();
  }, [restaurantId]);

  const fetchRestaurantMenu = async () => {
    setLoading(true);
    try {
      // 1. Fetch restaurant header info from mockData
      const foundRestaurant = restaurantList.find(
        (res) => String(res?.info?.id) === String(restaurantId)
      );
      const resInfo = foundRestaurant?.info || restaurantList[0]?.info;
      setRestaurantInfo(resInfo);

      // 2. Fetch restaurant menu items from mockData
      const items =
        mockMenuData[String(restaurantId)] || mockMenuData["default"];
      setMenuItems(items);
    } catch (err) {
      console.error("Error loading menu from mock data:", err);
    } finally {
      setLoading(false);
    }
  };

  // Filter Veg / All
  const displayedItems = vegOnly
    ? menuItems.filter(
        (item) =>
          item?.card?.info?.isVeg === 1 || item?.card?.info?.isVeg === true
      )
    : menuItems;

  if (loading) {
    return (
      <div className="mx-auto my-10 max-w-[800px] p-4">
        <div className="mb-6 h-[140px] rounded-xl bg-[#f3f4f6]" />
        <div className="mb-4 h-20 rounded-lg bg-[#f3f4f6]" />
        <div className="mb-4 h-20 rounded-lg bg-[#f3f4f6]" />
      </div>
    );
  }

  const {
    name = "Restaurant Menu",
    cuisines = [],
    costForTwoMessage = "₹350 for two",
    avgRating = "4.2",
    totalRatingsString = "1K+",
    sla = {},
  } = restaurantInfo || {};

  return (
    <div className="mx-auto my-6 max-w-[850px] px-5 pb-[60px] font-sans">
      {/* Top Navigation */}
      <div className="mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#e53e3e] no-underline"
        >
          ← Back to all restaurants
        </Link>
      </div>

      {/* Restaurant Header Card */}
      <div className="mb-7 rounded-2xl border border-[#edf2f7] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.06)]">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="mb-2 mt-0 text-[26px] text-[#1a202c]">
              {name}
            </h1>
            <p className="mb-2 mt-0 text-sm text-[#718096]">
              {Array.isArray(cuisines) ? cuisines.join(", ") : cuisines}
            </p>
            <div className="flex items-center gap-4 text-sm text-[#4a5568]">
              <span>⏱️ {sla?.deliveryTime || 30} mins</span>
              <span>•</span>
              <span>💰 {costForTwoMessage}</span>
            </div>
          </div>

          <div
            className={`rounded-lg px-3 py-2 text-center text-sm font-bold text-white ${
              avgRating >= 4 ? "bg-[#38a169]" : "bg-[#dd6b20]"
            }`}
          >
            ★ {avgRating}
            <div className="text-[10px] font-normal opacity-90">
              {totalRatingsString}
            </div>
          </div>
        </div>
      </div>

      {/* Menu Filters */}
      <div
        className="mb-5 flex items-center justify-between border-b-2 border-[#edf2f7] pb-3"
      >
        <h2 className="m-0 text-xl text-[#2d3748]">
          Recommended ({displayedItems.length})
        </h2>

        <button
          onClick={() => setVegOnly(!vegOnly)}
          className={`cursor-pointer rounded-full border-[1.5px] px-[14px] py-1.5 text-[13px] font-semibold ${
            vegOnly
              ? "border-[#38b2ac] bg-[#e6fffa] text-[#234e52]"
              : "border-[#cbd5e0] bg-[#f7fafc] text-[#4a5568]"
          }`}
        >
          {vegOnly ? "🌱 Pure Veg Only ✓" : "🌱 Pure Veg Only"}
        </button>
      </div>

      {/* Items List */}
      <div>
        {displayedItems.length === 0 ? (
          <p className="py-10 text-center text-[#a0aec0]">
            No items available in this category.
          </p>
        ) : (
          displayedItems.map((item, idx) => {
            const info = item?.card?.info;
            if (!info) return null;

            const rawPrice = info?.price || info?.defaultPrice || 19900;
            const price =
              rawPrice > 1000 ? Math.round(rawPrice / 100) : rawPrice;
            const isItemVeg = info?.isVeg === 1 || info?.isVeg === true;
            const rating = info?.ratings?.aggregatedRating?.rating;

            return (
              <div
                key={info?.id || idx}
                className="flex justify-between gap-6 border-b border-[#edf2f7] py-5"
              >
                {/* Item Details */}
                <div className="flex-1">
                  {/* Veg / Non-veg dot */}
                  <div
                    className={`mb-1.5 inline-flex h-[14px] w-[14px] items-center justify-center rounded-[3px] border-[1.5px] ${
                      isItemVeg ? "border-[#38a169]" : "border-[#e53e3e]"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isItemVeg ? "bg-[#38a169]" : "bg-[#e53e3e]"
                      }`}
                    />
                  </div>

                  <h3 className="mb-1.5 mt-0 text-[17px] text-[#2d3748]">
                    {info?.name}
                  </h3>

                  <p className="mb-2 mt-0 text-[15px] font-bold text-[#1a202c]">
                    ₹{price}
                  </p>

                  {rating && (
                    <div className="mb-2 text-xs font-bold text-[#2f855a]">
                      ★ {rating}
                    </div>
                  )}

                  {info?.description && (
                    <p className="m-0 max-w-[520px] text-[13px] leading-[1.5] text-[#718096]">
                      {info?.description}
                    </p>
                  )}
                </div>

                {/* Item Image and Add Button */}
                <div
                  className="relative flex h-[120px] w-[120px] shrink-0 flex-col items-center"
                >
                  {info?.imageId ? (
                    <img
                      src={`${CDN_IMG_URL}${info.imageId}`}
                      alt={info?.name}
                      className="h-24 w-[120px] rounded-xl object-cover"
                      onError={(e) => {
                        e.currentTarget.classList.add("hidden");
                      }}
                    />
                  ) : (
                    <div
                      className="flex h-24 w-[120px] items-center justify-center rounded-xl border border-dashed border-[#cbd5e0] bg-[#f7fafc] text-[28px]"
                    >
                      🍽️
                    </div>
                  )}

                  <button
                    className="absolute bottom-0 cursor-pointer rounded-md border-[1.5px] border-[#cbd5e0] bg-white px-5 py-1.5 text-[13px] font-bold uppercase tracking-[0.5px] text-[#38a169] shadow-[0_2px_8px_rgba(0,0,0,0.1)]"
                    onClick={() => dispatch(addItem(info))}
                  >
                    ADD
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default RestaurantMenuPage;
