import {
    memo,
    useEffect,
    useMemo,
    useState,
    type ChangeEvent,
    type FC,
} from "react";
import type { FormFieldType } from "../Types/FormFieldType";
import type { FormFieldValueType } from "../Types/FormFieldValueType";
import FormFieldAddons from "./FormFieldAddons";
import type { ValidatorPayloadType } from "../Types/ValidatorPayloadType";
import { cn } from "../Utils/cn";

type Props = FormFieldType & {
    name: string;
    updateParent: (payload: ValidatorPayloadType) => void;
    labelPosition?: "top" | "left";
};

const getDefaultValue = (type?: string): FormFieldValueType => {
    switch (type) {
        case "number":
            return 0;
        case "email":
        case "password":
        case "text":
        case "tel":
            return "";
        default:
            return "";
    }
};

const FormField: FC<Props> = memo((props: Props) => {
    const { name, updateParent, labelPosition } = props; // Deconstructing props for use in useEffect and useMemo
    const [fieldData, setFieldData] = useState<FormFieldType>(
        JSON.parse(JSON.stringify(props)) as FormFieldType
    ); // Cast props to FormFieldType for type safety

    useEffect(() => {
        // reattach the validator to the fieldData state
        setFieldData((prev) => {
            prev.validator = props.validator;
            return prev;
        });
    }, [props.validator]);

    const [fieldValue, setFieldValue] = useState<FormFieldValueType>(
        fieldData.value || getDefaultValue(fieldData.type)
    );
    const [fieldError, setFieldError] = useState<string>(fieldData.error || "");
    useEffect(() => {
        // reattach the validator to the fieldData state
        setFieldData((prev) => {
            prev.error = props.error;
            return prev;
        });
        setFieldError(props.error || "");
    }, [props.error]);

    const [fieldSuccess, setFieldSuccess] = useState<string>("");
    const [revealPassword, setRevealPassword] = useState<boolean>(false);

    const handleChange = (
        event: ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        setFieldValue(event.target.value.trim());
    };

    // Memoize the FormFieldAddons component to prevent unnecessary re-renders
    const memoizedAddons = useMemo(() => {
        const handleClear = () => {
            setFieldValue(getDefaultValue(fieldData.type));
            setFieldError("");
            setFieldSuccess("");

            setFieldData((prev) => {
                prev.value = fieldValue;
                prev.error = fieldError;
                return prev; // Return the updated state
            });
        };

        const togglePasswordVisibility = () => {
            // Make user of "prev => !prev" approach to toggle the state
            // this prevent issues with state updates
            setRevealPassword((prev) => !prev);
        };

        return (
            <FormFieldAddons
                clearable={fieldData.clearable}
                helperText={fieldData.helperText}
                handleClear={handleClear}
                revealPassword={fieldData.type === "password"}
                togglePasswordVisibility={togglePasswordVisibility}
            />
        );
    }, [fieldData, fieldValue, fieldError]);

    const handleBlur = () => {
        if (fieldValue === getDefaultValue(fieldData.type)) {
            setFieldError("");
            setFieldSuccess("");
        } else if (fieldData.validator) {
            fieldData
                .validator(fieldValue)
                .then((msg) => {
                    setFieldSuccess(msg);
                })
                .catch((err) => {
                    setFieldError(err.message);
                });
        }

        setFieldData((prev) => {
            prev.value = fieldValue;
            prev.error = fieldError;
            return prev; // Return the updated state
        });
    };

    useEffect(() => {
        updateParent({
            action: "updateError",
            target: name,
            data: fieldData,
        });
        updateParent({
            action: "updateValue",
            target: name,
            data: fieldData,
        });
    }, [fieldData, updateParent, name]);

    return (
        <div
            className={cn(
                props.className,
                `flex flex-col justify-between w-full`
            )}
        >
            <div
                className={`flex flex-${
                    labelPosition === "left" ? "row" : "col"
                } w-full  gap-1 items-start`}
            >
                {fieldData.label ? (
                    <label
                        id={`${name}-label`}
                        className="block font-medium text-gray-700 text-sm"
                        htmlFor={name + "-input"}
                    >
                        {fieldData.label + ":"}
                    </label>
                ) : null}
                <div
                    className={`flex bg-white justify-between align-middle gap-1 form-field w-full py-1 px-2 border focus-within:!border-transparent rounded-md 
                    ${
                        fieldError
                            ? "border-red-500"
                            : fieldSuccess
                            ? "border-green-500"
                            : "border-gray-300"
                    } 
                    ${
                        fieldData.disabled
                            ? "bg-gray-100 cursor-not-allowed"
                            : ""
                    } 
                    relative flex items-center  focus-within:outline-2 focus-within:outline-blue-600`}
                >
                    {fieldData.valueList && fieldData.valueList.length > 0 ? (
                        <select
                            id={name + "-input"}
                            name={name}
                            autoComplete={name}
                            value={fieldValue}
                            onBlur={handleBlur}
                            onChange={handleChange}
                            required={fieldData.required}
                            disabled={fieldData.disabled || false}
                            style={fieldData.style ? fieldData.style : {}}
                            aria-label={fieldData.label || ""}
                            aria-required={fieldData.required}
                            aria-invalid={!!fieldError}
                            aria-describedby={
                                fieldError ? `${name}-error` : undefined
                            }
                            aria-labelledby={
                                fieldData.label ? `${name}-label` : undefined
                            }
                        >
                            <option value=""></option>
                            {fieldData.valueList.map((option) => (
                                <option key={option} value={option}>
                                    {option}
                                </option>
                            ))}
                        </select>
                    ) : (
                        <input
                            id={name + "-input"}
                            name={name}
                            autoComplete={name}
                            type={
                                fieldData.type === "password" && revealPassword
                                    ? "text"
                                    : fieldData.type || "text"
                            }
                            placeholder={fieldData.placeholder || ""}
                            value={fieldValue}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            required={fieldData.required}
                            disabled={fieldData.disabled || false}
                            style={fieldData.style ? fieldData.style : {}}
                            aria-label={fieldData.label || ""}
                            aria-required={fieldData.required}
                            aria-invalid={!!fieldError}
                            aria-describedby={
                                fieldError ? `${name}-error` : undefined
                            }
                            aria-labelledby={
                                fieldData.label ? `${name}-label` : undefined
                            }
                            className={"!bg-transparent !outline-none w-full"}
                        />
                    )}
                    {memoizedAddons}
                </div>
            </div>
            {fieldError && (
                <div>
                    <span
                        id={`${name}-error`}
                        className="ml-2 text-red-600 text-xs"
                    >
                        {fieldError}
                    </span>
                </div>
            )}
            {fieldSuccess && (
                <div>
                    <span
                        id={`${name}-error`}
                        className="ml-2 text-green-600 text-xs"
                    >
                        {fieldSuccess}
                    </span>
                </div>
            )}
        </div>
    );
});

export default FormField;
