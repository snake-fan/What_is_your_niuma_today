interface OptionButtonProps {
  optionKey: string;
  text: string;
  isSelected: boolean;
  onClick: () => void;
}

export const OptionButton = ({ optionKey, text, isSelected, onClick }: OptionButtonProps) => {
  return (
    <button
      type="button"
      className={isSelected ? 'option-button option-button--selected' : 'option-button'}
      onClick={onClick}
    >
      <span className="option-button__key">{optionKey}</span>
      <span className="option-button__text">{text}</span>
    </button>
  );
};
