export type PromotionsType = {
    id: number;
    title: string;
    description: string;
    discount: number;
    startDate: Date;
    endDate: Date;
    isActive: boolean;
    business: string;
}