import { lazy, Suspense } from 'react';
import { PageSkeleton } from '../Skeletons';
const Hero = lazy(() => import('../dynamic-zone/Hero'));
const DescriptionInfo = lazy(() => import('../dynamic-zone/DescriptionInfo'));
const DescriptionInfoBasic = lazy(() => import('../dynamic-zone/DescriptionInfoBasic'));
const FAQ = lazy(() => import('./FAQ'));
const CounterUp = lazy(() => import('./CountUp'));
const CountriesSection = lazy(() => import('./CountriesSection'));
const ContactForm = lazy(() => import('./ContactForm'));
const DetailsCard = lazy(() => import('./DetailsCard'));
const Team = lazy(() => import('./Team'));
const Testimonials = lazy(() => import('./Testimonials'));
const Contact = lazy(() => import('./Contact'));

//ComponentCommonContactForm

const componentMap = {
  ComponentHeroHero1: Hero,
  ComponentCommonServicesLists1: DescriptionInfo,
  ComponentCommonDescriptionListsBasic: DescriptionInfoBasic,
  ComponentCommonFaq: FAQ,
  // ComponentCommonCounterUp: CounterUp,
  ComponentCommonCountriesSection: CountriesSection,
  ComponentCommonContactForm: ContactForm,
  ComponentCommonDetailsCard: DetailsCard,
  ComponentCommonTeam: Team,
  ComponentTestimonialsTestimonials: Testimonials,
  ComponentCommonContact: Contact,
  // ComponentPricingPricingGrid: PricingGrid,
  // add others here
};

const DynamicZoneProducts = ({ data }) => {
  if (!data?.length) return null;
  return (
    <Suspense fallback={<PageSkeleton />}>
      {data.map((component, index) => {
        const Component = componentMap[component.__typename];

        if (!Component) return null;

        return <Component key={index} {...component} />;
      })}
    </Suspense>
  );
};

export default DynamicZoneProducts;
