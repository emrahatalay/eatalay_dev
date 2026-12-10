import { capabilityRoute } from "../../_capabilities/routes";

const route = capabilityRoute("en");

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
