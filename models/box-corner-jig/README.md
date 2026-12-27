# Box corner jig

Slide two box sides into the channels to hold them at 90 degrees during assembly. The open corner leaves room for the joint and glue squeeze-out.

Open [corner-jig.scad](corner-jig.scad) in OpenSCAD and use **Window > Customizer** or edit the values at the top. All dimensions are in millimeters.

1. Measure the box sides and set `stock_thickness`. The default is 6.35 mm (1/4 inch).
2. Set `clearance` to the extra width across each channel. The default of zero matches the original jig. For a sliding fit, try 0.25 mm and test with an offcut before printing a set.
3. Press **F6**, export an STL, and print with the channels facing up. The flat base needs no supports.

| Setting | Default | Effect |
| --- | ---: | --- |
| `arm_length` | 30 | Length past the inside corner. Longer arms support more of each side. |
| `channel_depth` | 20 | Height of the guides above the floor. |
| `wall` | 2 | Thickness of the guide walls. |
| `floor_thickness` | 2 | Material under the stock. |
| `relief_radius` | 1 | Radius of the three corner recesses, limited to a quarter of the channel width. Set to zero to omit them. |
| `engrave_size` | true | Mark the stock thickness on the outer face, excluding clearance. |
