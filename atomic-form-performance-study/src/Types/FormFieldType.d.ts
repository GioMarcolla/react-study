import { type ClassValue } from "clsx";

export type FormFieldType = {
    key: string;
    className?: ClassValue;
    label?: string;
    type?: "text" | "email" | "password" | "number" | "tel";
    placeholder?: string;
    value?: FormFieldValueType;
    required: boolean;
    disabled?: boolean;
    clearable?: boolean;
    className?: string;
    style?: React.CSSProperties;
    helperText?: string;
    error?: string;
    valueList?: Array<string | number>;
    validator?: (value: FormFieldValueType) => Promise<string>;
};
