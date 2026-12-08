import { useSelector, useDispatch } from "react-redux";
import { setFilter, resetFilter } from "../store/propertySlice";

export const usePropertyFilter = () => {
  const dispatch = useDispatch();
  const { list, filter } = useSelector((state) => state.properties);

  const filteredProperties = list.filter((prop) => {
    if (filter.type !== "Todos" && prop.type !== filter.type) return false;
    if (filter.city !== "Todas" && prop.city !== filter.city) return false;
    if (filter.only360 && !prop.has360) return false;
    if (prop.price < filter.minPrice || prop.price > filter.maxPrice) return false;

    if (filter.searchQuery.trim() !== "") {
      const q = filter.searchQuery.toLowerCase();
      const matchTitle = prop.title.toLowerCase().includes(q);
      const matchCity = prop.city.toLowerCase().includes(q);
      const matchZone = prop.zone.toLowerCase().includes(q);
      if (!matchTitle && !matchCity && !matchZone) return false;
    }

    return true;
  });

  const updateFilter = (newFilter) => {
    dispatch(setFilter(newFilter));
  };

  const clearFilter = () => {
    dispatch(resetFilter());
  };

  return {
    filter,
    updateFilter,
    clearFilter,
    properties: filteredProperties,
    totalCount: filteredProperties.length
  };
};
