import {
    type ChangeEvent,
    type InputHTMLAttributes,
    type MouseEvent,
    type ReactNode,
    type Ref,
} from 'react';

export interface SpotlightInputProps
    extends Omit<
        InputHTMLAttributes<HTMLInputElement>,
        'size' | 'type' | 'value' | 'defaultValue' | 'onChange' | 'onClick' | 'onMouseDown' | 'onSubmit'
    > {
    /**
     * Значение поля ввода
     */
    value?: string;

    /**
     * Начальное значение поля
     */
    defaultValue?: string;

    /**
     * Растягивает компонент на ширину контейнера
     */
    block?: boolean;

    /**
     * Показывать крестик для очистки поля (при наличии значения)
     * @default true
     */
    clear?: boolean;

    /**
     * Набор цветов для компонента
     * @default 'default'
     */
    colors?: 'default' | 'inverted';

    /**
     * Отображение ошибки — строка покажет текст, boolean подсветит обводку
     */
    error?: ReactNode | boolean;

    /**
     * Неактивное состояние
     */
    disabled?: boolean;

    /**
     * Текст подсказки (placeholder)
     * @default 'Что будем искать?'
     */
    placeholder?: string;

    /**
     * Ref для обертки
     */
    wrapperRef?: Ref<HTMLDivElement> | null;

    /**
     * Слот слева (иконка поиска, например)
     */
    leftAddons?: ReactNode;

    /**
     * Слот справа (дополнительные кнопки)
     */
    rightAddons?: ReactNode;

    /**
     * Слот под инпутом (подсказка, ошибка)
     */
    bottomAddons?: ReactNode;

    /**
     * Дополнительный класс для корневого элемента
     */
    className?: string;

    /**
     * Дополнительный класс для поля ввода
     */
    fieldClassName?: string;

    /**
     * Дополнительный класс для нативного input
     */
    inputClassName?: string;

    /**
     * Класс, применяемый при фокусе
     */
    focusedClassName?: string;

    /**
     * Класс, применяемый при заполненном поле
     */
    filledClassName?: string;

    /**
     * Обработчик изменения значения
     */
    onChange?: (event: ChangeEvent<HTMLInputElement>, payload: { value: string }) => void;

    /**
     * Обработчик нажатия кнопки очистки
     */
    onClear?: (event: MouseEvent<HTMLButtonElement>) => void;

    /**
     * Обработчик нажатия кнопки отправки
     */
    onSubmit?: (event: MouseEvent<HTMLButtonElement>) => void;

    /**
     * Обработчик клика по полю
     */
    onClick?: (event: MouseEvent<HTMLDivElement>) => void;

    /**
     * Обработчик MouseDown по полю
     */
    onMouseDown?: (event: MouseEvent<HTMLDivElement>) => void;

    /**
     * Идентификатор для систем автоматизированного тестирования
     */
    dataTestId?: string;

    /**
     * Показывать кнопку отправки (стрелка вверх)
     * @default true
     */
    showSubmit?: boolean;
}
