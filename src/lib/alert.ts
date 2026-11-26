import Swal from "sweetalert2";

const brandColor = "#0d9488"; // teal-600

export const showSuccess = (title: string, text?: string) =>
  Swal.fire({
    icon: "success",
    title,
    text,
    confirmButtonColor: brandColor,
    confirmButtonText: "ঠিক আছে",
  });

export const showError = (title: string, text?: string) =>
  Swal.fire({
    icon: "error",
    title,
    text,
    confirmButtonColor: brandColor,
    confirmButtonText: "ঠিক আছে",
  });

export const showConfirm = async (
  title: string,
  text?: string,
  confirmText = "হ্যাঁ, নিশ্চিত"
) => {
  const result = await Swal.fire({
    icon: "warning",
    title,
    text,
    showCancelButton: true,
    confirmButtonColor: brandColor,
    cancelButtonColor: "#6b7280",
    confirmButtonText: confirmText,
    cancelButtonText: "বাতিল",
  });
  return result.isConfirmed;
};

export const showToast = (title: string, icon: "success" | "error" | "info" = "success") =>
  Swal.fire({
    toast: true,
    position: "top-end",
    icon,
    title,
    showConfirmButton: false,
    timer: 2500,
    timerProgressBar: true,
  });