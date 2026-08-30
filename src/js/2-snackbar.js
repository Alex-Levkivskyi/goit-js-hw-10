import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";

const form = document.querySelector(".form");

form.addEventListener("submit", event => {
  event.preventDefault();

  const delayInput = form.elements.delay.value;
  const stateInput = form.elements.state.value;
  const delay = Number(delayInput);

  createPromise(delay, stateInput)
    .then(resolvedDelay => {
      iziToast.success({
        title: "Success",
        message: `✅ Fulfilled promise in ${resolvedDelay}ms`,
        position: "topRight",
      });
    })
    .catch(rejectedDelay => {
      iziToast.error({
        title: "Error",
        message: `❌ Rejected promise in ${rejectedDelay}ms`,
        position: "topRight",
      });
    });
});

function createPromise(delay, state) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (state === "fulfilled") {
        resolve(delay);
      } else {
        reject(delay);
      }
    }, delay);
  });
}