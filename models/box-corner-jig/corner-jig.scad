stock_thickness = 6.35;
clearance = 0;
arm_length = 30;
channel_depth = 20;
wall = 2;
floor_thickness = 2;
relief_radius = 1;
engrave_size = true;

module corner_jig() {
    slot = stock_thickness + clearance;
    reach = slot + arm_length;
    height = floor_thickness + channel_depth;
    opening = slot / 3;
    start = slot + opening;
    inner = slot + wall;
    bevel = max(0, opening - (2 - sqrt(2)) * wall);
    radius = min(relief_radius, slot / 4);
    boss = radius + wall;
    eps = 0.01;
    $fn = 96;

    assert(stock_thickness > 0 && clearance >= 0);
    assert(wall > 0 && floor_thickness > 0 && channel_depth > 0);
    assert(arm_length > max(opening, wall + bevel));
    assert(relief_radius >= 0 && radius < wall);
    assert(boss < start, "Reduce wall or relief radius for thin stock");

    module channel() {
        translate([start - eps, 0])
            square([reach - start + 2 * eps, slot]);
    }

    module both_arms() {
        children();
        mirror([1, -1, 0]) children();
    }

    module footprint() {
        difference() {
            union() {
                polygon([[-wall, 0], [0, -wall], [reach, -wall], [reach, inner],
                         [inner + bevel, inner], [inner, inner + bevel],
                         [inner, reach], [-wall, reach]]);
                circle(r = boss);
            }
            polygon([[0, 0], [start, 0], [start, slot], [slot, start], [0, start]]);
            if (radius > 0) {
                circle(r = radius);
                both_arms() translate([slot, 0]) circle(r = radius);
            }
        }
    }

    difference() {
        union() {
            linear_extrude(floor_thickness) footprint();
            translate([0, 0, floor_thickness])
                linear_extrude(channel_depth)
                    difference() {
                        footprint();
                        both_arms() channel();
                    }
        }
        if (engrave_size) {
            label = str(stock_thickness, " mm");
            size = min(height / 2, (reach - boss) * 0.75 / len(label));
            translate([(reach + boss) / 2, -wall * 0.6, height / 2])
                rotate([90, 0, 0])
                    linear_extrude(wall * 0.4 + eps)
                        text(label, size, halign = "center", valign = "center");
        }
    }
}

render() corner_jig();
