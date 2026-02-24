import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface RegisteredBusiness {
    id: string;
    tagline?: string;
    name: string;
    contactPerson: string;
    businessType: BusinessType;
    description: string;
    email: string;
    campaignDetails: CampaignDetails;
    logoUrl?: string;
    phone: string;
    registeredAt: Time;
    brandColor?: string;
}
export interface CampaignDetails {
    city: string;
    quantity: bigint;
}
export type Time = bigint;
export enum BusinessType {
    startup = "startup",
    other = "other",
    brand = "brand",
    smallBusiness = "smallBusiness"
}
export interface backendInterface {
    getAllBusinesses(): Promise<Array<RegisteredBusiness>>;
    registerBusiness(id: string, name: string, contactPerson: string, email: string, phone: string, businessType: BusinessType, description: string, city: string, quantity: bigint, logoUrl: string | null, brandColor: string | null, tagline: string | null): Promise<void>;
}
