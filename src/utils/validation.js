export function validateCheckout(values) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Укажите имя: не менее двух символов.";
  const digits = values.phone.replace(/\D/g, "");
  if (
    !/^[+\d\s()-]+$/.test(values.phone) ||
    digits.length < 10 ||
    digits.length > 15
  )
    errors.phone = "Введите корректный номер телефона.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Введите корректный email.";
  if (values.address.trim().length < 10)
    errors.address = "Укажите город, улицу, дом и квартиру.";
  return errors;
}
