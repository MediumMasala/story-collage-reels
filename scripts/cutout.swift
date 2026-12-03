// Subject cutout with macOS Vision (VNGenerateForegroundInstanceMaskRequest).
// usage: swift scripts/cutout.swift in.png out.png
// Writes a PNG of the input with everything except the foreground subjects transparent.
import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
guard args.count >= 3 else { print("usage: cutout in.png out.png [each]"); exit(1) }
let inURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])

guard let ci = CIImage(contentsOf: inURL) else { print("cannot read \(args[1])"); exit(1) }
let handler = VNImageRequestHandler(ciImage: ci)
let req = VNGenerateForegroundInstanceMaskRequest()
try handler.perform([req])
guard let obs = req.results?.first else { print("no subject found"); exit(2) }
print("instances: \(obs.allInstances.count)")
if args.count == 4 && args[3] == "each" {
  for inst in obs.allInstances {
    let b = try obs.generateMaskedImage(ofInstances: IndexSet(integer: inst), from: handler, croppedToInstancesExtent: false)
    let o = CIImage(cvPixelBuffer: b)
    let u = URL(fileURLWithPath: args[2].replacingOccurrences(of: ".png", with: "_\(inst).png"))
    try CIContext().writePNGRepresentation(of: o, to: u, format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
    print("wrote \(u.path)")
  }
  exit(0)
}
let buf = try obs.generateMaskedImage(ofInstances: obs.allInstances, from: handler, croppedToInstancesExtent: false)
let out = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
let cs = CGColorSpace(name: CGColorSpace.sRGB)!
try ctx.writePNGRepresentation(of: out, to: outURL, format: .RGBA8, colorSpace: cs)
print("wrote \(args[2])")
