import React, { useEffect, useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import './CategoryPage.css';

// Mock specific database for different categories
const getModelsForCategory = (categoryId: string) => {
  const baseSpecs = [
    { name: 'Engine', value: 'Liquid-Cooled DOHC' },
    { name: 'Torque', value: 'Peak at 9000 RPM' },
    { name: 'Weight', value: 'Optimized dry weight' }
  ];

  if (categoryId === '125cc') {
    return [
      { id: '125-1', name: 'DUKE 125', description: 'Sharp, urban naked streetfighter. The ultimate entry into performance riding.', price: '₹ 1,78,000', image: 'url(/assets/bikes/bike_duke_125cc_1772480233379.png) center/cover', specs: [{ name: 'Power', value: '14.5 HP' }, ...baseSpecs] },
      { id: '125-2', name: 'RC 125', description: 'Track-inspired aerodynamics for the daily commute. Aggressive riding posture.', price: '₹ 1,89,000', image: 'url(/assets/bikes/bike_rc_125cc_1772480572979.png) center/cover', specs: [{ name: 'Power', value: '14.5 HP' }, ...baseSpecs] },
      { id: '125-3', name: 'PULSAR NS125', description: 'Muscular styling with a refined perimeter frame for superior handling.', price: '₹ 1,05,000', image: 'url(/assets/bikes/bike_aero_profile_1772478796312.png) center/cover', specs: [{ name: 'Power', value: '12 HP' }, ...baseSpecs] }
    ];
  }
  
  if (categoryId === '150cc') {
    return [
      { id: '150-1', name: 'YZF R15 V4', description: 'Aerodynamic superiority with Variable Valve Actuation. The ultimate 150cc track tool.', price: '₹ 1,82,000', image: 'url(/assets/bikes/bike_r15_150cc_1772480249218.png) center/cover', specs: [{ name: 'Power', value: '18.4 HP' }, ...baseSpecs] },
      { id: '150-2', name: 'MT-15 V2', description: 'The dark warrior of the streets. Hyper-naked styling with unbelievable agility.', price: '₹ 1,68,000', image: 'url(/assets/bikes/bike_mt_150cc_1772480588828.png) center/cover', specs: [{ name: 'Power', value: '18.4 HP' }, ...baseSpecs] },
      { id: '150-3', name: 'PULSAR N160', description: 'Refined dual-channel ABS and segment-leading torque for the urban jungle.', price: '₹ 1,30,000', image: 'url(/assets/bikes/bike_rear_neon_1772478862770.png) center/cover', specs: [{ name: 'Power', value: '16 HP' }, ...baseSpecs] }
    ];
  }

  if (categoryId === '200cc') {
    return [
      { id: '200-1', name: 'PULSAR NS200', description: 'Aggressive streetfighter stance. Liquid-cooled triple spark engine for raw performance.', price: '₹ 1,42,000', image: 'url(/assets/bikes/bike_ns200_200cc_1772480265364.png) center/cover', specs: [{ name: 'Power', value: '24.5 HP' }, ...baseSpecs] },
      { id: '200-2', name: 'APACHE RTR 200 4V', description: 'Race-tuned slipper clutch and adjustable suspension for exact control.', price: '₹ 1,47,000', image: 'url(/assets/bikes/bike_apache_200cc_1772480620322.png) center/cover', specs: [{ name: 'Power', value: '20.8 HP' }, ...baseSpecs] },
      { id: '200-3', name: 'DUKE 200', description: 'The original hooligan. Unmatched power-to-weight ratio in the 200cc segment.', price: '₹ 1,96,000', image: 'url(/assets/bikes/bike_hud_interface_1772478827818.png) center/cover', specs: [{ name: 'Power', value: '25 HP' }, ...baseSpecs] }
    ];
  }

  if (categoryId === '350cc') {
    return [
      { id: '350-1', name: 'CLASSIC 350', description: 'Timeless retro design. The legendary thumper engine reborn with modern refinement.', price: '₹ 2,20,000', image: 'url(/assets/bikes/bike_re_350cc_1772480293046.png) center/cover', specs: [{ name: 'Power', value: '20.2 HP' }, ...baseSpecs] },
      { id: '350-2', name: 'HUNTER 350', description: 'A shot of pure motorcycling. Compact geometry for navigating tight city streets.', price: '₹ 1,70,000', image: 'url(/assets/bikes/bike_hunter_350cc_1772480638242.png) center/cover', specs: [{ name: 'Power', value: '20.2 HP' }, ...baseSpecs] },
      { id: '350-3', name: 'METEOR 350', description: 'The definitive cruiser. Forward footpegs and an effortless riding posture.', price: '₹ 2,05,000', image: 'url(/assets/bikes/bike_wheel_intake_1772478814373.png) center/cover', specs: [{ name: 'Power', value: '20.2 HP' }, ...baseSpecs] }
    ];
  }

  if (categoryId === '650cc') {
    return [
      { id: '650-1', name: 'CONTINENTAL GT 650', description: 'The pinnacle of authentic cafe racer styling with an exhilarating parallel-twin.', price: '₹ 3,19,000', image: 'url(/assets/bikes/bike_cg_650cc_1772480351591.png) center/cover', specs: [{ name: 'Power', value: '47 HP' }, ...baseSpecs] },
      { id: '650-2', name: 'INTERCEPTOR 650', description: 'Easy-going, relaxed geometry. The quintessential old-school roadster.', price: '₹ 3,03,000', image: 'url(/assets/bikes/bike_interceptor_650cc_1772480653647.png) center/cover', specs: [{ name: 'Power', value: '47 HP' }, ...baseSpecs] },
      { id: '650-3', name: 'SUPER METEOR 650', description: 'The archetypal cruiser. Built for munching endless miles in absolute comfort.', price: '₹ 3,60,000', image: 'url(/assets/bikes/bike_aero_profile_1772478796312.png) center/cover', specs: [{ name: 'Power', value: '47 HP' }, ...baseSpecs] }
    ];
  }

  if (categoryId === '1000cc') {
    return [
      { id: '1000-1', name: 'PANIGALE V4', description: 'Aerodynamic winglets, single-sided swingarm, and a monstrous V4 engine. Pure track dominance.', price: '₹ 27,40,000', image: 'url(/assets/bikes/bike_panigale_1000cc_1772480367283.png) center/cover', specs: [{ name: 'Power', value: '215.5 HP' }, ...baseSpecs] },
      { id: '1000-2', name: 'NINJA ZX-10R', description: 'The serial superbike champion. Ram air intake and aggressive Kawasaki green styling.', price: '₹ 16,80,000', image: 'url(/assets/bikes/bike_zx10r_1000cc_1772480684788.png) center/cover', specs: [{ name: 'Power', value: '203 HP' }, ...baseSpecs] },
      { id: '1000-3', name: 'S1000RR', description: 'German precision meets unbelievable acceleration. Symmetrical headlights and carbon wheels.', price: '₹ 20,50,000', image: 'url(/assets/bikes/bike_wheel_intake_1772478814373.png) center/cover', specs: [{ name: 'Power', value: '210 HP' }, ...baseSpecs] }
    ];
  }

  return [];
};

// Map Categories to specific CSS Theme classes
const getThemeClass = (categoryId: string) => {
  if (categoryId === '350cc') return 'theme-retro';
  if (categoryId === '1000cc') return 'theme-supersport';
  return 'theme-default';
};

const categoryTitles: Record<string, string> = {
  '125cc': '125CC LIGHTWEIGHT',
  '150cc': '150CC COMMUTER',
  '200cc': '200CC STREET',
  '350cc': '350CC HERITAGE',
  '650cc': '650CC HIGHWAY',
  '1000cc': '1000CC SUPER SPORTS',
};

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Scroll to top on route change
    window.scrollTo(0, 0);
    // Trigger entrance animation
    setMounted(false);
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, [category]);

  if (!category || !categoryTitles[category]) {
    // Redirect invalid category back to explore page
    return <Navigate to="/explore" replace />;
  }

  const themeClass = getThemeClass(category);
  const title = categoryTitles[category];
  const models = getModelsForCategory(category);

  return (
    <div className={`category-page ${themeClass}`}>
      <div className={`container animate-fade-in-up ${mounted ? '' : 'loading-state'}`} style={{ opacity: mounted ? 1 : 0, transition: 'opacity 0.5s ease' }}>
        
        <div className="category-header text-center">
          <h1 className="explore-title text-gradient">{title}</h1>
          <p className="explore-subtitle text-muted">Precision engineering for every rider class.</p>
        </div>

        <div className="model-list">
          {models.map((model) => (
            <div key={model.id} className="model-card">
              <div className="model-image-container glass-panel">
                <div 
                  className="model-image" 
                  style={{ background: model.image }}
                />
              </div>
              
              <div className="model-details">
                <h2 className="model-name">{model.name}</h2>
                <p className="model-desc">{model.description}</p>
                
                <table className="specs-table">
                  <tbody>
                    {model.specs.map((spec, idx) => (
                      <tr key={idx}>
                        <th>{spec.name}</th>
                        <td>{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                <div className="model-footer">
                  <div className="model-price">{model.price}</div>
                  <button className="btn-enquire">Enquire Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default CategoryPage;
