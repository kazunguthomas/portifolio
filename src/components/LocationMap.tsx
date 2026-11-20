import { useCallback, useState } from 'react';
import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAIROBI_POSITION = {
  lat: -1.2921,
  lng: 36.8219,
};

const ATTRIBUTION_IDS = ['gmp_mcp_codeassist_v1_aistudio'];

function MapCanvas() {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-[240px] w-full flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 text-center">
        <MapPin className="h-6 w-6 text-[var(--accent-text)]" aria-hidden="true" />
        <p className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
          {PROFILE.location}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Interactive map unavailable right now. Available for on-site &amp; remote engagements.
        </p>
      </div>
    );
  }

  return (
    <div className="relative h-[240px] w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]">
      {status === APILoadingStatus.LOADING && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[var(--bg-surface-muted)] text-xs text-[var(--text-muted)]">
          Loading Nairobi map...
        </div>
      )}
      <GoogleMap
        defaultCenter={NAIROBI_POSITION}
        defaultZoom={12}
        mapId="DEMO_MAP_ID"
        gestureHandling="cooperative"
        disableDefaultUI={false}
        internalUsageAttributionIds={ATTRIBUTION_IDS}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={markerRef}
          position={NAIROBI_POSITION}
          title={`${PROFILE.fullName} — ${PROFILE.location}`}
          onClick={handleMarkerClick}
        >
          <Pin background="#2563EB" borderColor="#1E40AF" glyphColor="#FFFFFF" />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow anchor={marker} onCloseClick={() => setInfoOpen(false)} maxWidth={220}>
            <div className="p-0.5 text-slate-900">
              <p className="font-display text-xs font-bold">{PROFILE.shortBrand}</p>
              <p className="mt-0.5 text-[11px] text-slate-600">
                {PROFILE.location} · Open to Remote &amp; On-Site
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

export default function LocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="flex h-[240px] w-full flex-col items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)] p-5 text-center">
        <MapPin className="h-6 w-6 text-[var(--accent-text)]" aria-hidden="true" />
        <p className="mt-2 font-display text-sm font-semibold text-[var(--text-primary)]">
          {PROFILE.location}
        </p>
        <p className="mt-1 text-xs text-[var(--text-muted)]">
          Based in Nairobi, Kenya · Available for remote &amp; local collaboration.
        </p>
      </div>
    );
  }

  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker']}
      language="en"
      region="KE"
    >
      <MapCanvas />
    </APIProvider>
  );
}
