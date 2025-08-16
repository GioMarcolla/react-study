import {
    faCircleInfo,
    faCircleXmark,
    faEye,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { memo, useEffect, useMemo, useState, type FC } from "react";

type Props = {
    clearable?: boolean;
    helperText?: string;
    handleClear?: () => void;
    revealPassword?: boolean;
    togglePasswordVisibility?: () => void;
};

const defaultClassNames = "inline-flex items-center text-gray-200";

const FormFieldAddons: FC<Props> = memo((props: Props) => {
    const [showTooltip, setShowTooltip] = useState<boolean>(false);
    const memoizedEyeIcon = useMemo(() => {
        return <FontAwesomeIcon icon={faEye} style={{ maxHeight: "16px" }} />;
    }, []);
    const memoizedClearIcon = useMemo(() => {
        return (
            <FontAwesomeIcon
                icon={faCircleXmark}
                style={{ maxHeight: "16px" }}
            />
        );
    }, []);
    const memoizedInfoIcon = useMemo(() => {
        return (
            <FontAwesomeIcon
                icon={faCircleInfo}
                style={{ maxHeight: "16px" }}
            />
        );
    }, []);

    const { handleClear, clearable } = props; // Deconstructing props for use in useEffect
    useEffect(() => {
        if (clearable && !handleClear) {
            throw new Error(
                "FormFieldAddons: 'handleClear' prop is required when 'clearable' is true."
            );
        }
    }, [handleClear, clearable]);

    return (
        <div
            className={
                "flex justify-center align-middle gap-1 p-0 focus-within:!border-transparent 0 relative items-center"
            }
        >
            {props.revealPassword && (
                <span
                    className={
                        defaultClassNames +
                        " hover:text-green-600 hover:cursor-pointer"
                    }
                    onClick={props.togglePasswordVisibility}
                    tabIndex={0}
                    aria-label="Reveal"
                >
                    {memoizedEyeIcon}
                </span>
            )}
            {props.clearable && (
                <span
                    className={
                        defaultClassNames +
                        " hover:text-red-600 hover:cursor-pointer"
                    }
                    onClick={props.handleClear}
                    tabIndex={0}
                    aria-label="Clear"
                >
                    {memoizedClearIcon}
                </span>
            )}
            {props.helperText ? (
                <>
                    <span
                        className={defaultClassNames + " hover:text-blue-600"}
                        onMouseEnter={() => setShowTooltip(true)}
                        onMouseLeave={() => setShowTooltip(false)}
                        tabIndex={0}
                        onFocus={() => setShowTooltip(true)}
                        onBlur={() => setShowTooltip(false)}
                    >
                        {memoizedInfoIcon}
                    </span>
                    {showTooltip ? (
                        <div className="left-full z-10 absolute bg-gray-800 shadow-lg ml-4 px-3 py-2 rounded min-w-[200px] text-white text-xs whitespace-pre-line">
                            {props.helperText}
                        </div>
                    ) : null}
                </>
            ) : null}
        </div>
    );
});

export default FormFieldAddons;
