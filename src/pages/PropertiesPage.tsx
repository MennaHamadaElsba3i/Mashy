import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useLanguage } from '../i18n/useLanguage';
import { propertiesData } from '../data/properties';
import { neighborhoodsData } from '../data/neighborhoods';
import { buildingsData } from '../data/buildings';
import type { ApartmentClassification, AvailabilityStatus } from '../types';
import { PageHeader } from '../components/PageHeader';
import { PropertyCard } from '../components/PropertyCard';

type PriceRangeKey = 'all' | 'upTo3500' | 'from3500To5000' | 'above5000';

export function PropertiesPage() {
  const { lang, t, pick } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') ?? '');
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');

  const selectedNeighborhood = searchParams.get('neighborhood') ?? 'all';
  const selectedBuilding = searchParams.get('building') ?? 'all';
  const selectedClassification = (searchParams.get('classification') ?? 'all') as
    | 'all'
    | ApartmentClassification;
  const selectedAvailability = (searchParams.get('status') ?? 'all') as
    | 'all'
    | AvailabilityStatus;

  const updateParam = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value === 'all' || value === '') {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    setSearchParams(params);
  };

  const filteredProperties = useMemo(() => {
    const q = search.trim().toLowerCase();

    return propertiesData.filter((property) => {
      if (selectedNeighborhood !== 'all' && property.neighborhood !== selectedNeighborhood)
        return false;
      if (selectedBuilding !== 'all' && property.buildingSlug !== selectedBuilding) return false;
      if (selectedClassification !== 'all' && property.classification !== selectedClassification)
        return false;
      if (selectedAvailability !== 'all' && property.availability !== selectedAvailability)
        return false;

      if (priceRange === 'upTo3500' && property.monthlyPriceSar > 3500) return false;
      if (
        priceRange === 'from3500To5000' &&
        (property.monthlyPriceSar < 3500 || property.monthlyPriceSar > 5000)
      )
        return false;
      if (priceRange === 'above5000' && property.monthlyPriceSar <= 5000) return false;

      if (q) {
        const haystack = [
          property.title.ar,
          property.title.en,
          property.location.ar,
          property.location.en,
          property.neighborhoodLabel.ar,
          property.neighborhoodLabel.en,
          property.buildingName.ar,
          property.buildingName.en,
          property.description.ar,
          property.description.en,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    search,
    selectedNeighborhood,
    selectedBuilding,
    selectedClassification,
    selectedAvailability,
    priceRange,
  ]);

  const hasActiveFilters =
    search.trim() !== '' ||
    selectedNeighborhood !== 'all' ||
    selectedBuilding !== 'all' ||
    selectedClassification !== 'all' ||
    selectedAvailability !== 'all' ||
    priceRange !== 'all';

  const resetAll = () => {
    setSearch('');
    setPriceRange('all');
    setSearchParams(new URLSearchParams());
  };

  const activeNeighborhoodInfo = useMemo(() => {
    if (selectedNeighborhood === 'all') return null;
    return neighborhoodsData.find((n) => n.slug === selectedNeighborhood) ?? null;
  }, [selectedNeighborhood]);

  const activeBuildingInfo = useMemo(() => {
    if (selectedBuilding === 'all') return null;
    return buildingsData.find((b) => b.slug === selectedBuilding) ?? null;
  }, [selectedBuilding]);

  const headerEyebrow = activeBuildingInfo
    ? pick(activeBuildingInfo.neighborhoodLabel)
    : activeNeighborhoodInfo
    ? pick(activeNeighborhoodInfo.zone)
    : t.propertiesPage.eyebrow;

  const headerTitle = activeBuildingInfo
    ? `${t.propertiesPage.buildingTitlePrefix} ${pick(activeBuildingInfo.name)}`
    : activeNeighborhoodInfo
    ? `${t.propertiesPage.neighborhoodTitlePrefix} ${pick(activeNeighborhoodInfo.name)}`
    : t.propertiesPage.title;

  const headerSubtitle = activeBuildingInfo
    ? pick(activeBuildingInfo.shortDescription)
    : activeNeighborhoodInfo
    ? pick(activeNeighborhoodInfo.description)
    : t.propertiesPage.subtitle;

  const labelCls =
    lang === 'en'
      ? 'block text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2'
      : 'block text-xs font-semibold text-muted-foreground mb-2';

  const selectCls =
    'w-full bg-background border border-border px-3.5 py-3 text-sm text-primary focus:border-primary focus:outline-none transition-colors cursor-pointer';

  return (
    <>
      <PageHeader
        eyebrow={headerEyebrow}
        title={headerTitle}
        subtitle={headerSubtitle}
        rightSlot={
          <div className="space-y-3 md:text-end">
            <p className="text-sm text-muted-foreground">
              <span className="font-latin-num text-2xl text-primary me-2">
                {filteredProperties.length}
              </span>
              {t.propertiesPage.resultsCount}
            </p>
            {(activeNeighborhoodInfo || activeBuildingInfo) && (
              <Link
                to="/properties"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-accent underline underline-offset-4 transition-colors"
              >
                {t.propertiesPage.showAllNeighborhoods}
              </Link>
            )}
          </div>
        }
      />

      {/* Smart Search & Filter Toolbar */}
      <section className="border-b border-border bg-muted/35 py-7">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
            {/* Search Input */}
            <div className="sm:col-span-2 lg:col-span-3">
              <label htmlFor="property-search" className={labelCls}>
                <span className="inline-flex items-center gap-1.5">
                  <SlidersHorizontal className="h-3 w-3" strokeWidth={1.5} />
                  {t.nav.properties}
                </span>
              </label>
              <div className="relative">
                <Search
                  className="h-4 w-4 text-muted-foreground absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                  strokeWidth={1.5}
                />
                <input
                  id="property-search"
                  name="search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t.propertiesPage.searchPlaceholder}
                  className="w-full bg-background border border-border ps-10 pe-4 py-3 text-sm text-primary placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Neighborhood Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-location" className={labelCls}>
                {t.propertiesPage.filterLocationLabel}
              </label>
              <select
                id="filter-location"
                name="neighborhood"
                value={selectedNeighborhood}
                onChange={(e) => updateParam('neighborhood', e.target.value)}
                className={selectCls}
              >
                <option value="all">{t.propertiesPage.filterAll}</option>
                {neighborhoodsData.map((n) => (
                  <option key={n.slug} value={n.slug}>
                    {pick(n.name)}
                  </option>
                ))}
              </select>
            </div>

            {/* Building Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-building" className={labelCls}>
                {t.propertiesPage.filterBuildingLabel}
              </label>
              <select
                id="filter-building"
                name="building"
                value={selectedBuilding}
                onChange={(e) => updateParam('building', e.target.value)}
                className={selectCls}
              >
                <option value="all">{t.propertiesPage.filterAll}</option>
                {buildingsData.map((b) => (
                  <option key={b.slug} value={b.slug}>
                    {pick(b.name)}
                  </option>
                ))}
              </select>
            </div>

            {/* Classification Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-classification" className={labelCls}>
                {t.propertiesPage.filterClassificationLabel}
              </label>
              <select
                id="filter-classification"
                name="classification"
                value={selectedClassification}
                onChange={(e) => updateParam('classification', e.target.value)}
                className={selectCls}
              >
                <option value="all">{t.propertiesPage.classifications.all}</option>
                <option value="studio">{t.propertiesPage.classifications.studio}</option>
                <option value="one-bedroom">{t.propertiesPage.classifications['one-bedroom']}</option>
                <option value="two-bedroom">{t.propertiesPage.classifications['two-bedroom']}</option>
              </select>
            </div>

            {/* Availability Status Filter */}
            <div className="lg:col-span-1">
              <label htmlFor="filter-status" className={labelCls}>
                {t.propertiesPage.filterAvailabilityLabel}
              </label>
              <select
                id="filter-status"
                name="status"
                value={selectedAvailability}
                onChange={(e) => updateParam('status', e.target.value)}
                className={selectCls}
              >
                <option value="all">{t.propertiesPage.availabilities.all}</option>
                <option value="available">{t.propertiesPage.availabilities.available}</option>
                <option value="occupied">{t.propertiesPage.availabilities.occupied}</option>
              </select>
            </div>

            {/* Price Range Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="filter-price" className={labelCls}>
                {t.propertiesPage.filterPriceLabel}
              </label>
              <select
                id="filter-price"
                name="priceRange"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeKey)}
                className={selectCls}
              >
                <option value="all">{t.propertiesPage.priceRanges.all}</option>
                <option value="upTo3500">{t.propertiesPage.priceRanges.upTo3500}</option>
                <option value="from3500To5000">
                  {t.propertiesPage.priceRanges.from3500To5000}
                </option>
                <option value="above5000">{t.propertiesPage.priceRanges.above5000}</option>
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <div className="flex items-center justify-end">
              <button
                type="button"
                onClick={resetAll}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-accent transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{t.propertiesPage.resetFilters}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Listings Grid */}
      <section className="py-12 md:py-16">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          {filteredProperties.length === 0 ? (
            <div className="border border-border py-16 px-6 text-center max-w-xl mx-auto">
              <h2
                className={`text-primary ${
                  lang === 'en' ? 'font-display text-3xl' : 'text-2xl font-semibold'
                }`}
              >
                {t.propertiesPage.emptyTitle}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {t.propertiesPage.emptyDescription}
              </p>
              <button
                type="button"
                onClick={resetAll}
                className={`mt-6 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3.5 hover:bg-accent hover:text-primary transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'text-[10px] tracking-[0.2em] uppercase font-medium'
                    : 'text-xs font-semibold'
                }`}
              >
                {t.propertiesPage.resetFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-14">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} aspectClass="aspect-[4/3]" />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
