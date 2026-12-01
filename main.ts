// This extension intentionally performs no runtime UTF-8 conversion.
// Its pxt.json requests UTF-8 at compile time.
//% color=#2878B8 block="UTF-8"
namespace utf8switch {
    /** Compile-time package option test; this function has no runtime effect. */
    //% blockId=utf8switch_marker block="UTF-8 扩展测试标记"
    export function marker(): void {
    }
}
