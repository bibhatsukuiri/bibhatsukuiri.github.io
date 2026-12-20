(() => {
  window.PUBLICATIONS = window.PUBLICATIONS || [];

  const publication = {
    t: 'Resonance detuning and fabrication tolerance in a photonic crystal defect cavity for ethanol-water sensing',
    j: 'Physica E: Low-dimensional Systems and Nanostructures',
    y: 2027,
    f: 2.5,
    d: 'https://doi.org/10.1016/j.physe.2026.116731',
    r: 'Corresponding author',
    o: 62,
    research: 'Uses transfer-matrix modelling of a symmetric SiO2/TiO2 defect cavity near 1550 nm to distinguish refractive-index-induced resonance shifts from angular detuning and fabrication disorder. The ethanol-water index sweep shifts the resonance by 1.834 nm while the quality factor remains near 324. Angular variation produces a 278.69 nm blue shift with substantial broadening. Across 750 simulated structures with 3% random thickness variation, the resonance-wavelength standard deviation is 17.96 nm, with little change in individual linewidths. The results motivate fixed incidence geometry and device-specific baseline calibration.',
    authors: ['Sinh Nguyen Xuan', 'Binoy Das', 'Amrita Veeravalli', 'Bibhatsu Kuiri']
  };

  const title = publication.t.toLowerCase();
  const duplicate = window.PUBLICATIONS.some(item =>
    item.t?.toLowerCase() === title || item.d === publication.d
  );

  if (!duplicate) window.PUBLICATIONS.unshift(publication);
})();
