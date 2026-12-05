import { WORKSHOP_ADDRESS, WORKSHOP_CITY_LINE, WORKSHOP_MAP_URL } from "@/lib/site";

export function WorkshopAddress() {
  return (
    <a href={WORKSHOP_MAP_URL} className="underline decoration-current/45 underline-offset-4 hover:decoration-current">
      {WORKSHOP_ADDRESS.streetAddress}
      <br />
      {WORKSHOP_CITY_LINE}
    </a>
  );
}
