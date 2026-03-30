import { useEffect, useState } from 'react';

type SearchBarProps = {
    initialValue?: string;
    onSearch: (value: string) => void;
}

const SearchBar = ({ initialValue = '', onSearch }: SearchBarProps) => {
    const [value, setValue] = useState(initialValue);

    useEffect(() => {
        setValue(initialValue);
    }, [initialValue]);

    const handleSubmit: React.ComponentProps<'form'>['onSubmit'] = (e) => {
        e.preventDefault();

        if (!value.trim()) {
            return;
        }

        onSearch(value);
    };

    return (
        <form className="search-bar" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Введите название фильма..."
                value={value}
                onChange={(e) => { setValue(e.target.value); }}
                className="search-bar__input"
            />
            <button type="submit" className="button">
                Поиск
            </button>
        </form>
    );
};

export default SearchBar;