export type TargetGroupId = "obcan" | "ucitel" | "obchodnik";

export interface TargetGroup {
	id: TargetGroupId;
	name: string;
	description: string;
}

export const TARGET_GROUPS: TargetGroup[] = [
	{
		id: "obcan",
		name: "Běžný občan",
		description: "Dotazník pro běžné občany",
	},
	{
		id: "ucitel",
		name: "Učitel",
		description: "Dotazník pro učitele",
	},
	{
		id: "obchodnik",
		name: "Obchodník",
		description: "Dotazník pro obchodníky",
	},
];
