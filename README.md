# React virtualized list from scratch

This PR contains the react virtualized list created from scratch. I have used multiple references to understand and implement this virtualization.

I will be updating this README.md file soon.

Before implementing react virtualized list you need to understand few concepts like `getBoundingClientRect`, `IntersectionObserver`, and `useRef`.

I am assuming that you are aware about this concpets. Let's dig in.

The DOM method `getBoundingClientRect` gives us the top, bottom, height, width, x, and y values of the component/DOM node on which this method is called.

You can read more about `getBoundingClientRect` in the [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect).

The most important concept that we will be using here is the top position. Let's understand first how a top position is calculated with respect to the current or calling node.

The top or y value is the distance from the viewport to the element. The top can be negative if the element is somewhat outside the viewport. This is used for scrollable lists to identify the relative position of an element with respect to the viewport.

<img width="1031" height="722" alt="image" src="https://github.com/user-attachments/assets/53e793d3-bfba-416b-9d68-a17cbd87286a">

Now if you understand the viewport and top, then it is easier for you to understand the further concepts.

## References

- [Create a React virtualization/windowing component from scratch](https://dev.to/mr_mornin_star/create-a-react-virtualizationwindowing-component-from-scratch-54lj)
- [easy-virtualization](https://github.com/murilovarela/easy-virtualization/blob/master/README.md)
- [Make your virtualized list](https://dev.to/murilovarela/make-your-virtualized-list-5cpm)
