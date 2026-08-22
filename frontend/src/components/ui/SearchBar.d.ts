interface SearchBarProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    debounceMs?: number;
}
export declare function SearchBar({ value, onChange, placeholder, debounceMs, }: SearchBarProps): import("react").JSX.Element;
export default SearchBar;
