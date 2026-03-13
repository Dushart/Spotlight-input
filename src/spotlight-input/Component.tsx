import React, {
    type AnimationEvent,
    forwardRef,
    type KeyboardEvent,
    type MouseEvent,
    useCallback,
    useRef,
    useState,
} from 'react';
import { mergeRefs } from 'react-merge-refs';
import cn from 'classnames';

import { getDataTestId } from '@alfalab/core-components-shared';

import { type SpotlightInputProps } from './types';

import defaultColors from './default.module.css';
import invertedColors from './inverted.module.css';
import styles from './index.module.css';

const colorCommonStyles = {
    default: defaultColors,
    inverted: invertedColors,
};

const CrossCircleIcon: React.FC<React.SVGAttributes<SVGElement>> = (props) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M12 2C17.5228 2.00001 22 6.47716 22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2ZM12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20C16.4183 20 20 16.4183 20 12C20 7.58173 16.4183 4.00001 12 4ZM16.207 9.20703L13.4141 12L16.207 14.793L14.793 16.207L12 13.4141L9.20703 16.207L7.79297 14.793L10.5859 12L7.79297 9.20703L9.20703 7.79297L12 10.5859L14.793 7.79297L16.207 9.20703Z"
            fill="currentColor"
        />
    </svg>
);

const ArrowUpIcon: React.FC<React.SVGAttributes<SVGElement>> = (props) => (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <path
            d="M9 3.75v10.5M9 3.75 4.5 8.25M9 3.75l4.5 4.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export const SpotlightInput = forwardRef<HTMLInputElement, SpotlightInputProps>(
    (
        {
            value,
            defaultValue,
            block = false,
            clear = true,
            colors = 'default',
            error,
            disabled,
            placeholder = 'Что будем искать?',
            wrapperRef,
            leftAddons,
            rightAddons,
            bottomAddons,
            className,
            fieldClassName,
            inputClassName,
            focusedClassName,
            filledClassName,
            onChange,
            onClear,
            onSubmit,
            onClick,
            onMouseDown,
            onFocus,
            onBlur,
            onKeyDown,
            onAnimationStart,
            dataTestId,
            showSubmit = true,
            ...restProps
        },
        ref,
    ) => {
        const uncontrolled = value === undefined;
        const inputRef = useRef<HTMLInputElement>(null);

        const [focused, setFocused] = useState(restProps.autoFocus);
        const [stateValue, setStateValue] = useState(defaultValue || '');

        const filled = Boolean(uncontrolled ? stateValue : value);
        const [autofilled, setAutofilled] = useState(false);

        const hasError = Boolean(error);
        const clearButtonVisible = clear && filled && !disabled;

        const colorStyles = colorCommonStyles[colors];

        const handleFieldClick = useCallback(
            (event: MouseEvent<HTMLDivElement>) => {
                inputRef.current?.focus();

                if (onClick) {
                    onClick(event);
                }
            },
            [onClick],
        );

        const handleInputFocus = useCallback(
            (event: React.FocusEvent<HTMLInputElement>) => {
                if (onFocus) {
                    onFocus(event);
                }

                setFocused(true);
            },
            [onFocus],
        );

        const handleInputBlur = useCallback(
            (event: React.FocusEvent<HTMLInputElement>) => {
                setFocused(false);

                if (onBlur) {
                    onBlur(event);
                }
            },
            [onBlur],
        );

        const handleInputChange = useCallback(
            (event: React.ChangeEvent<HTMLInputElement>) => {
                const inputValue = event.target.value;

                if (onChange) {
                    onChange(event, { value: inputValue });
                }

                if (uncontrolled) {
                    setStateValue(inputValue);
                }
            },
            [onChange, uncontrolled],
        );

        const handleKeyDown = useCallback(
            (event: KeyboardEvent<HTMLInputElement>) => {
                if (event.key === 'Enter' && onSubmit) {
                    onSubmit(event as unknown as MouseEvent<HTMLButtonElement>);
                }

                if (onKeyDown) {
                    onKeyDown(event);
                }
            },
            [onKeyDown, onSubmit],
        );

        const handleClear = useCallback(
            (event: MouseEvent<HTMLButtonElement>) => {
                if (!clearButtonVisible) return;

                if (uncontrolled) {
                    setStateValue('');
                }

                if (onClear) {
                    onClear(event);
                }

                if (inputRef.current && !focused) {
                    inputRef.current.focus();
                }
            },
            [clearButtonVisible, focused, onClear, uncontrolled],
        );

        const handleSubmit = useCallback(
            (event: MouseEvent<HTMLButtonElement>) => {
                if (onSubmit) {
                    onSubmit(event);
                }
            },
            [onSubmit],
        );

        const handleAnimationStart = useCallback(
            (event: AnimationEvent<HTMLInputElement>) => {
                if (onAnimationStart) {
                    onAnimationStart(event);
                }

                setAutofilled(event.animationName.includes('start'));
            },
            [onAnimationStart],
        );

        const preventDefault = (e: React.UIEvent) => e.preventDefault();

        const showActions = filled || autofilled;

        return (
            <div
                className={cn(
                    styles.component,
                    colorStyles.component,
                    {
                        [styles.block]: block,
                        [styles.disabled]: disabled,
                        [colorStyles.disabled]: disabled,
                        [styles.focused]: focused,
                        [colorStyles.focused]: focused,
                        [colorStyles.hasError]: hasError,
                        ...(focusedClassName ? { [focusedClassName]: focused } : {}),
                        ...(filledClassName ? { [filledClassName]: filled } : {}),
                    },
                    className,
                )}
                ref={wrapperRef}
                onClick={handleFieldClick}
                onMouseDown={onMouseDown}
                data-test-id={getDataTestId(dataTestId)}
            >
                <div className={cn(styles.inner, fieldClassName)}>
                    {leftAddons && (
                        <div className={styles.leftAddons}>{leftAddons}</div>
                    )}

                    <div className={styles.inputWrapper}>
                        <input
                            {...restProps}
                            ref={mergeRefs([ref, inputRef])}
                            className={cn(
                                styles.input,
                                colorStyles.input,
                                {
                                    [colorStyles.error]: hasError,
                                },
                                inputClassName,
                            )}
                            disabled={disabled}
                            placeholder={placeholder}
                            value={uncontrolled ? stateValue : value}
                            onChange={handleInputChange}
                            onFocus={handleInputFocus}
                            onBlur={handleInputBlur}
                            onKeyDown={handleKeyDown}
                            onAnimationStart={handleAnimationStart}
                            autoComplete={restProps.autoComplete || 'off'}
                            data-test-id={getDataTestId(dataTestId, 'input')}
                        />
                    </div>

                    {showActions && (
                        <div className={styles.actions}>
                            {clearButtonVisible && (
                                <button
                                    type="button"
                                    className={cn(styles.clearButton)}
                                    onClick={handleClear}
                                    onMouseDown={preventDefault}
                                    disabled={disabled}
                                    tabIndex={-1}
                                    aria-label="Очистить"
                                    data-test-id={getDataTestId(dataTestId, 'clear')}
                                >
                                    <CrossCircleIcon className={cn(styles.clearIcon, colorStyles.clearIcon)} />
                                </button>
                            )}

                            {showSubmit && clearButtonVisible && (
                                <div className={cn(styles.divider, colorStyles.divider)} />
                            )}

                            {showSubmit && (
                                <button
                                    type="button"
                                    className={cn(styles.submitButton, colorStyles.submitButton)}
                                    onClick={handleSubmit}
                                    onMouseDown={preventDefault}
                                    disabled={disabled}
                                    aria-label="Отправить"
                                    data-test-id={getDataTestId(dataTestId, 'submit')}
                                >
                                    <ArrowUpIcon />
                                </button>
                            )}
                        </div>
                    )}

                    {rightAddons && (
                        <div className={styles.rightAddons}>{rightAddons}</div>
                    )}
                </div>

                {bottomAddons && (
                    <div className={styles.bottomAddons}>{bottomAddons}</div>
                )}
            </div>
        );
    },
);

SpotlightInput.displayName = 'SpotlightInput';
