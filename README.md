# React virtualized list from scratch

This PR contains the react virtualized list created from scratch. I have used multiple references to understand and implement this virtualization.

I will be updating this README.md file soon.

Before implementing react virtualized list you need to understand few concepts like `getBoundingClientRect`, `intersectionObserver`, `useref`.

I am assuming that you are aware about this concpets. Let's dig in.

The dom method `getBoundingClientRect`, gives us the TOP, BOTTOM, HEIGHT, WIDTH, X, Y of the component/DOM node on which this method is called.

You can read more about `getBoundingClientRect` [here](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect).

And most concept that we will be using here is the Top, let's understand first how a Top is calculated with respect the current or calling node.

The top or Y here is the distance from the Viewport till the element. The top can be negative if the element is somewhat outside the viewport. This is used for scrollable lists to identify the relative position of element with respect to vieport.

<img width="1031" height="722" alt="image" src="https://github.com/user-attachments/assets/53e793d3-bfba-416b-9d68-a17cbd87286a">

Now if you understand the viewport and top. Then it is easier for you to understand the further concepts.

## References

- https://dev.to/mr_mornin_star/create-a-react-virtualizationwindowing-component-from-scratch-54lj
- https://github.com/murilovarela/easy-virtualization/blob/master/README.md
- https://dev.to/murilovarela/make-your-virtualized-list-5cpm
