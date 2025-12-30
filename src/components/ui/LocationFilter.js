import React, { useMemo } from 'react';

// Minimal hierarchical Rwanda locations dataset for demo purposes
const RWANDA_LOCATIONS = {
  Kigali: {
    name: 'Kigali',
    districts: {
      Gasabo: {
        sectors: {
          Kigombe: { cells: ['Kimironko', 'Gikondo'] },
          Jali: { cells: ['Jali Cell 1', 'Jali Cell 2'] },
        },
      },
      Kicukiro: {
        sectors: {
          Kagarama: { cells: ['Kagarama A', 'Kagarama B'] },
          Niboye: { cells: ['Niboye A', 'Niboye B'] },
        },
      },
      Nyarugenge: {
        sectors: {
          Kigali: { cells: ['Centre', 'Rwezamenyo'] },
          Gitega: { cells: ['Gitega A', 'Gitega B'] },
        },
      },
    },
  },
  Northern: {
    name: 'Northern',
    districts: {
      Musanze: { sectors: { Ruhengeri: { cells: ['Ruhengeri A', 'Ruhengeri B'] } } },
    },
  },
};

export default function LocationFilter({ value = {}, onChange }) {
  const provinces = useMemo(() => Object.keys(RWANDA_LOCATIONS), []);

  const districts = useMemo(() => {
    if (!value.province) return [];
    const p = RWANDA_LOCATIONS[value.province];
    return p ? Object.keys(p.districts) : [];
  }, [value.province]);

  const sectors = useMemo(() => {
    if (!value.province || !value.district) return [];
    const d = RWANDA_LOCATIONS[value.province].districts[value.district];
    return d ? Object.keys(d.sectors) : [];
  }, [value.province, value.district]);

  const cells = useMemo(() => {
    if (!value.province || !value.district || !value.sector) return [];
    const s = RWANDA_LOCATIONS[value.province].districts[value.district].sectors[value.sector];
    return s ? s.cells || [] : [];
  }, [value.province, value.district, value.sector]);

  function handleSelect(level, v) {
    const next = { ...value };
    if (level === 'province') {
      next.province = v || null;
      next.district = null;
      next.sector = null;
      next.cell = null;
      next.village = '';
    }
    if (level === 'district') {
      next.district = v || null;
      next.sector = null;
      next.cell = null;
      next.village = '';
    }
    if (level === 'sector') {
      next.sector = v || null;
      next.cell = null;
      next.village = '';
    }
    if (level === 'cell') {
      next.cell = v || null;
      next.village = '';
    }
    onChange?.(next);
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-center">
      <select
        className="border rounded px-3 py-2 bg-white"
        value={value.province || ''}
        onChange={(e) => handleSelect('province', e.target.value || null)}
      >
        <option value="">Select Province</option>
        {provinces.map((p) => (
          <option key={p} value={p}>{RWANDA_LOCATIONS[p].name}</option>
        ))}
      </select>

      <select
        className="border rounded px-3 py-2 bg-white"
        value={value.district || ''}
        onChange={(e) => handleSelect('district', e.target.value || null)}
        disabled={!districts.length}
      >
        <option value="">Select District</option>
        {districts.map((d) => (
          <option key={d} value={d}>{d}</option>
        ))}
      </select>

      <select
        className="border rounded px-3 py-2 bg-white"
        value={value.sector || ''}
        onChange={(e) => handleSelect('sector', e.target.value || null)}
        disabled={!sectors.length}
      >
        <option value="">Select Sector</option>
        {sectors.map((s) => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>

      <select
        className="border rounded px-3 py-2 bg-white"
        value={value.cell || ''}
        onChange={(e) => handleSelect('cell', e.target.value || null)}
        disabled={!cells.length}
      >
        <option value="">Select Cell</option>
        {cells.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        placeholder="Street / Village"
        className="border rounded px-3 py-2 bg-white"
        value={value.village || ''}
        onChange={(e) => onChange?.({ ...value, village: e.target.value })}
      />
    </div>
  );
}
