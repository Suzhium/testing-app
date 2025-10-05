import { APIProvider, AdvancedMarker, Map as GoogleMap } from "@vis.gl/react-google-maps";
import { type FC } from "react";

type BlockMapProps = {
  center: {
    lat: number;
    lng: number;
  };
};

const BlockMap: FC<BlockMapProps> = ({ center }) => {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    throw new Error("Google Maps API key is missing.");
  }

  return (
    <>
      <APIProvider apiKey={apiKey}>
        <GoogleMap
          mapId={process.env.NEXT_PUBLIC_MAP_ID}
          style={{ width: "100%", height: "300px" }}
          defaultCenter={center}
          zoom={15}
          gestureHandling={"none"} // Disable all gestures, including scrolling
          draggable={false} // Prevent dragging the map
          disableDefaultUI={true}
        >
          <AdvancedMarker position={center} />
        </GoogleMap>
      </APIProvider>
    </>
  );
};

export default BlockMap;
