export function SectionIndex({
  id,
  name,
  labelledBy,
  className = '',
  children,
  as: Component = 'section',
  ...rest
}) {
  return (
    <Component
      id={id}
      aria-labelledby={labelledBy}
      data-section-name={name}
      className={className}
      {...rest}
    >
      {children}
    </Component>
  );
}
