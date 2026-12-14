import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import React, {useEffect, useRef, useState} from 'react';
import {HOTEL_CONTACT} from '../data/hotelData';

interface ResolvedCoordinates {
  lat: number;
  lng: number;
  formattedAddress: string;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const MAP_QUERY_ADDRESS = '32 Ogunmwenyi Rd, Oka, Benin City 300102, Edo, Nigeria';

const HotelMapCanvas: React.FC = () => {
  const placesLibrary = useMapsLibrary('places');
  const [coords, setCoords] = useState<ResolvedCoordinates | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    if (hasFetchedRef.current) return;
    let cancelled = false;

    const resolveViaPlacesOrGeocode = async () => {
      try {
        const geocodeRes = await fetch('/api/hotel-location');
        if (geocodeRes.status === 429) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (geocodeRes.ok) {
          const geoData = (await geocodeRes.json()) as ResolvedCoordinates;
          if (!cancelled && typeof geoData.lat === 'number' && typeof geoData.lng === 'number') {
            hasFetchedRef.current = true;
            setCoords(geoData);
            setStatus('ready');
            return;
          }
        }
      } catch {
        // Fallback to Places API (New) client library if server geocode is unavailable
      }

      if (!placesLibrary) return;

      try {
        hasFetchedRef.current = true;
        const {places} = await placesLibrary.Place.searchByText({
          textQuery: MAP_QUERY_ADDRESS,
          fields: ['location', 'formattedAddress', 'displayName'],
          maxResultCount: 1,
        });

        const firstPlace = places?.[0];
        if (!cancelled && firstPlace?.location) {
          setCoords({
            lat: firstPlace.location.lat(),
            lng: firstPlace.location.lng(),
            formattedAddress: firstPlace.formattedAddress || HOTEL_CONTACT.postalAddress,
          });
          setStatus('ready');
          return;
        }

        if (!cancelled) {
          setStatus('error');
        }
      } catch (err) {
        const errText = String(err);
        if (
          errText.includes('RESOURCE_EXHAUSTED') ||
          errText.includes('OVER_QUERY_LIMIT') ||
          errText.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        if (!cancelled) {
          setStatus('error');
        }
      }
    };

    resolveViaPlacesOrGeocode();
    return () => {
      cancelled = true;
    };
  }, [placesLibrary]);

  if (status === 'loading') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#053B38] text-sm text-[#CFE0DC]">
        Loading Cavan Hotels map…
      </div>
    );
  }

  if (status === 'error' || !coords) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#053B38] p-6 text-center text-[#FAF5E8]">
        <p className="font-serif text-xl font-medium text-[#E5C76B]">{HOTEL_CONTACT.brandName}</p>
        <p className="mt-2 max-w-sm text-sm text-[#CFE0DC]">{HOTEL_CONTACT.streetAddress}</p>
        <p className="mt-1 text-xs text-[#9DB8B2]">{HOTEL_CONTACT.postalAddress}</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      defaultCenter={{lat: coords.lat, lng: coords.lng}}
      defaultZoom={16}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      className="h-full w-full"
    >
      <AdvancedMarker
        ref={markerRef}
        position={{lat: coords.lat, lng: coords.lng}}
        title={HOTEL_CONTACT.brandName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#053B38"
          borderColor="#D4AF37"
          glyphColor="#E5C76B"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#042B28]">
            <p className="font-serif text-base font-semibold text-[#053B38]">
              {HOTEL_CONTACT.brandName}
            </p>
            <p className="mt-1 text-xs leading-snug text-[#365552]">
              {HOTEL_CONTACT.streetAddress}
            </p>
            <p className="mt-0.5 text-[11px] text-[#4F6B67]">{coords.formattedAddress}</p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
};

export const HotelLocationMap: React.FC = () => {
  if (!MAPS_API_KEY) {
    return (
      <div className="flex h-[320px] sm:h-[360px] w-full flex-col items-center justify-center rounded-xl border border-[#D4AF37]/40 bg-[#053B38] p-6 text-center text-[#FAF5E8]">
        <p className="font-serif text-xl text-[#E5C76B]">{HOTEL_CONTACT.brandName}</p>
        <p className="mt-2 max-w-sm text-sm text-[#CFE0DC]">{HOTEL_CONTACT.postalAddress}</p>
      </div>
    );
  }

  return (
    <div className="h-[320px] sm:h-[360px] w-full overflow-hidden rounded-xl border border-[#D4AF37]/45 bg-[#053B38] shadow-xl">
      <APIProvider apiKey={MAPS_API_KEY} libraries={['marker', 'places']} language="en" region="NG">
        <HotelMapCanvas />
      </APIProvider>
    </div>
  );
};
