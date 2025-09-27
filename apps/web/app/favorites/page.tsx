
import FavouritesClient from "./components/favoritesContainer";
import { fetchJSON } from "@/lib/api";

export default async function FavouritesPage() {
  const stats = await fetchJSON("/market/stats");

  console.log('====================================');
  console.log(stats, "sjsjsj");
  console.log('====================================');

  return <FavouritesClient stats={stats} />;
}
