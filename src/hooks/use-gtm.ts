import { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";

type DataLayerValue = string | number | boolean | null | undefined;

type AccordionAction = "Open" | "Close";
type CarouselAction = "Next" | "Prev";

interface DataLayerThis {
  reset(): void;
}

interface BaseEventData {
  event?: "event_cta" | "event_accordion" | "event_carrousel" | "pageView";
  [key: string]: DataLayerValue;
}

interface CTAEventData extends BaseEventData {
  event: "event_cta";
  cta_name: string;
}

interface AccordionEventData extends BaseEventData {
  event: "event_accordion";
  accordion_name: string;
  accordion_action: AccordionAction;
}

interface CarouselEventData extends BaseEventData {
  event: "event_carrousel";
  carousel_name: string;
  carousel_action: CarouselAction;
}

type GenericEventData = BaseEventData;

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown> | ((this: DataLayerThis) => void)>;
  }
}

const useGTM = () => {
  const pushToDataLayer = useCallback((data: GenericEventData): void => {
    if (typeof window !== "undefined") {
      window.dataLayer.push(function () {
        this.reset();
      });

      window.dataLayer.push(data);
    }
  }, []);

  // CTA Event
  const trackCTA = useCallback(
    (
      ctaName: string,
      additionalData?: Omit<CTAEventData, "event" | "cta_name">
    ): void => {
      const eventData: GenericEventData = {
        event: "event_cta",
        cta_name: ctaName,
        ...additionalData,
      };

      pushToDataLayer(eventData);
    },
    [pushToDataLayer]
  );

  // Accordion Event
  const trackAccordion = useCallback(
    (
      accordionName: string,
      accordionAction: AccordionAction,
      additionalData?: Omit<
        AccordionEventData,
        "event" | "accordion_name" | "accordion_action"
      >
    ): void => {
      const eventData: GenericEventData = {
        event: "event_accordion",
        accordion_name: accordionName,
        accordion_action: accordionAction,
        ...additionalData,
      };

      pushToDataLayer(eventData);
    },
    [pushToDataLayer]
  );

  // Carrousel Event
  const trackCarousel = useCallback(
    (
      carouselName: string,
      carouselAction: CarouselAction,
      additionalData?: Omit<
        CarouselEventData,
        "event" | "carousel_name" | "carousel_action"
      >
    ): void => {
      const eventData: GenericEventData = {
        event: "event_carrousel",
        carousel_name: carouselName,
        carousel_action: carouselAction,
        ...additionalData,
      };

      pushToDataLayer(eventData);
    },
    [pushToDataLayer]
  );

  const trackPageView = useCallback(
    (contentGroup: string): void => {
      const eventData: GenericEventData = {
        content_group: contentGroup,
      };

      pushToDataLayer(eventData);
    },
    [pushToDataLayer]
  );

  return {
    pushToDataLayer,
    trackCTA,
    trackAccordion,
    trackCarousel,
    trackPageView,
  };
};

export default useGTM;

export const useGTMPageView = (getContentGroup: () => string): void => {
  const location = useLocation();
  const { trackPageView } = useGTM();

  useEffect(() => {
    const contentGroup = getContentGroup();

    trackPageView(contentGroup);
  }, [location.pathname, getContentGroup, trackPageView]);
};
