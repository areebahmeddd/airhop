// Objective-C bridge for AirhopWatchModule.swift, with the same method set as
// AirhopWatchModule.kt, so one spec (src/bridge/NativeAirhopWatch.ts) covers
// both platforms.
#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>

@interface RCT_EXTERN_REMAP_MODULE(AirhopWatch, AirhopWatchModule, RCTEventEmitter)

RCT_EXTERN_METHOD(setState:(NSString *)json
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(takePanicRequest:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(endPanicRequest:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)

@end
