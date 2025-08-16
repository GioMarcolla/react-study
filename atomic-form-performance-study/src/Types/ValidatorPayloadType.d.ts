export type ValidatorPayloadType = {
    action: "updateValue" | "updateError";
    target: string;
    data: FormFieldType;
};