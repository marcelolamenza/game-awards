export type Nominee={id:string;name:string;imageUrl:string};
export type Category={id:string;name:string;imageUrl:string;nominees:Nominee[]};
export type EventStatus='setup'|'open'|'closed'|'ready';
export type AwardEvent={id:string;name:string;code:string;status:EventStatus;createdAt:number;categories:Category[];demo?:boolean;ownerId?:string};
export type Vote={id:string;eventId:string;categoryId:string;nomineeId:string;voterId:string;voterName:string;updatedAt:number};
