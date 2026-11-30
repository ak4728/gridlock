/* =====================================================================
   GRIDLOCK! built-in question bank
   Easiest way to change it: open edit.html (the "Edit questions" button
   on the host board). A clue with "off": true is a spare: it stays in the
   bank but is never picked until you tick "Use" in the editor.
   ===================================================================== */
window.QUESTION_BANK = {
  "settings": {"categoriesPerBoard":8,"values":[200,400,600,800,1000],"doubleDowns":1,"wrongPenalty":true,"autoOpenBuzzers":false},

  "categories": [
    {
      "name": "Traffic Flow",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"The three fundamental variables commonly used to describe traffic flow.","answer":"What are flow, speed, and density?"},
        {"value":200,"clue":"This is the number of vehicles occupying a unit length of roadway, usually given in vehicles per mile per lane.","answer":"What is density?","off":true},
        {"value":400,"clue":"This quantity is calculated as the reciprocal of average headway, after converting units appropriately.","answer":"What is traffic flow?"},
        {"value":400,"clue":"This is the time between successive vehicles passing a point, measured front bumper to front bumper.","answer":"What is headway?","off":true},
        {"value":600,"clue":"This is the technical term for the maximum density, written kj, reached when traffic comes to a standstill and speed drops to zero.","answer":"What is jam density?"},
        {"value":600,"clue":"The density at which flow reaches its maximum is called this.","answer":"What is critical density?","off":true},
        {"value":800,"clue":"This principle states that vehicles cannot simply appear or disappear within a roadway segment.","answer":"What is the conservation law?"},
        {"value":800,"clue":"His 1935 model assumes speed falls in a straight line as density rises.","answer":"Who is Greenshields?","off":true},
        {"value":1000,"clue":"This American researcher's 1961 nonlinear speed-density model, derived from car-following theory, approaches free-flow speed at low densities.","answer":"Who is Gordon Newell?"},
        {"value":1000,"clue":"His 1959 logarithmic speed-density model fits congested traffic well but predicts infinite speed as density approaches zero.","answer":"Who is Greenberg?","off":true}
      ]
    },

    {
      "name": "Probability & Statistics",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"This distribution describes the number of vehicles arriving in a fixed time interval when arrivals are random and independent.","answer":"What is the Poisson distribution?"},
        {"value":200,"clue":"This measure of spread is the square root of the variance.","answer":"What is the standard deviation?","off":true},
        {"value":400,"clue":"This distribution places a random departure within a defined time window while maintaining relatively controlled demand.","answer":"What is the uniform distribution?"},
        {"value":400,"clue":"This bell-shaped distribution is often used for drivers' desired speeds.","answer":"What is the normal distribution?","off":true},
        {"value":600,"clue":"If arrivals follow a Poisson process, the time between arrivals follows this distribution.","answer":"What is the exponential distribution?"},
        {"value":600,"clue":"This theorem explains why the average of many simulation runs tends toward a normal distribution.","answer":"What is the central limit theorem?","off":true},
        {"value":800,"clue":"This right-skewed distribution may represent headways better when car-following and vehicle interaction become important.","answer":"What is the lognormal distribution?"},
        {"value":800,"clue":"This range around a sample mean is expected to contain the true mean with a stated probability, such as 95%.","answer":"What is a confidence interval?","off":true},
        {"value":1000,"clue":"In a chi-square goodness-of-fit test, a p-value below 0.05 generally leads to this conclusion.","answer":"What is reject the null hypothesis?"},
        {"value":1000,"clue":"This goodness-of-fit test compares cumulative distributions and, unlike chi-square, does not need the data grouped into bins.","answer":"What is the Kolmogorov-Smirnov (K-S) test?","off":true}
      ]
    },

    {
      "name": "TransModeler",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"This is the default car-following model in TransModeler.","answer":"What is the Modified General Motors (GM) model?"},
        {"value":200,"clue":"TransModeler shares its network and demand data directly with this Caliper travel demand forecasting package.","answer":"What is TransCAD?","off":true},
        {"value":400,"clue":"TransModeler's travel demand is usually supplied as this table, which gives the number of trips from each origin zone to each destination zone.","answer":"What is an origin-destination (O-D) matrix?"},
        {"value":400,"clue":"This parameter represents a driver’s preferred additional time gap from the vehicle ahead.","answer":"What is the headway buffer?","off":true},
        {"value":600,"clue":"This parameter determines how far upstream a driver begins mandatory lane-changing decisions for a required turn or exit.","answer":"What is critical distance?"},
        {"value":600,"clue":"Lanes restricted to carpools, buses or toll payers, which TransModeler models with lane-use restrictions, go by this general name.","answer":"What are managed lanes (HOV/HOT lanes)?","off":true},
        {"value":800,"clue":"TransModeler combines travel time and toll costs into this quantity for toll-sensitive route choice.","answer":"What is generalized cost?"},
        {"value":800,"clue":"Route choice in TransModeler can draw on these time-of-day records saved from earlier runs.","answer":"What are historical travel times?","off":true},
        {"value":1000,"clue":"This driver characteristic can be represented using a lognormal distribution to capture different willingness to pay for travel-time savings.","answer":"What is Value of Time?"},
        {"value":1000,"clue":"Besides Modified GM, TransModeler offers this psycho-physical car-following model that is also the basis of VISSIM.","answer":"What is the Wiedemann model?","off":true}
      ]
    },

    {
      "name": "Data & Databases",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"In a database, this identifies a roadway link so it can be connected to information stored in another table.","answer":"What is a unique ID/key?"},
        {"value":200,"clue":"Each row in a database table is called this.","answer":"What is a record?","off":true},
        {"value":400,"clue":"This join keeps every record from the TransModeler network and adds observed data where a matching ID exists.","answer":"What is a Left Join?"},
        {"value":400,"clue":"Each column in a database table is called this.","answer":"What is a field (attribute)?","off":true},
        {"value":600,"clue":"This join keeps only records that exist in both datasets.","answer":"What is an Inner Join?"},
        {"value":600,"clue":"This language is the standard way to query a relational database.","answer":"What is SQL?","off":true},
        {"value":800,"clue":"To see observed volumes and assigned volumes side by side in TransModeler, these are the tables you need to join.","answer":"What are Links, Segments and Validation Counts?"},
        {"value":800,"clue":"This join keeps every record from both tables, matched where possible.","answer":"What is a full outer join?","off":true},
        {"value":1000,"clue":"A single roadway link connected to several lane records is this type of database relationship.","answer":"What is a one-to-many relationship?"},
        {"value":1000,"clue":"A field in one table that points to the unique key of another table is called this.","answer":"What is a foreign key?","off":true}
      ]
    },

    {
      "name": "Tool Selection",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"Queue spillback, detailed lane changing, and merge interactions tend to increase the need for this analysis level.","answer":"What is microscopic simulation?"},
        {"value":200,"clue":"This manual's deterministic, equation-based methods are the usual first stop for level of service at a single intersection or segment.","answer":"What is the Highway Capacity Manual (HCM)?","off":true},
        {"value":400,"clue":"This type of model is generally more appropriate when the primary question is regional route diversion and network-wide demand redistribution.","answer":"What is a travel demand/macroscopic model?"},
        {"value":400,"clue":"These quick, low-cost tools estimate impacts from simple relationships before any detailed model is built.","answer":"What are sketch-planning tools?","off":true},
        {"value":600,"clue":"This level of model sits between the two extremes: it tracks individual vehicles but moves them with simplified, aggregate flow relationships.","answer":"What is mesoscopic simulation?"},
        {"value":600,"clue":"This FHWA document series is the standard reference for choosing and applying traffic analysis tools.","answer":"What is the Traffic Analysis Toolbox?","off":true},
        {"value":800,"clue":"This spreadsheet-based tool from FHWA evaluates factors such as study area, facility type, management strategies, traveler response, and performance measures.","answer":"What is the DSM Auto Tool?"},
        {"value":800,"clue":"Linking a regional demand model to a microsimulation of a smaller area is called this kind of modeling.","answer":"What is multi-resolution modeling (MRM)?","off":true},
        {"value":1000,"clue":"The most detailed available model is not automatically the best model; selection should primarily be driven by this.","answer":"What is the analysis question or study objective?"},
        {"value":1000,"clue":"Besides the study question, these three practical limits often decide which tool you can actually use.","answer":"What are budget, schedule and data availability?","off":true}
      ]
    },

    {
      "name": "Model Development & Review",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"This process adjusts model parameters so simulated conditions reasonably reproduce observed conditions.","answer":"What is calibration?"},
        {"value":200,"clue":"This first review step looks for coding mistakes in the network and demand before any parameters are adjusted.","answer":"What is error checking (verification)?","off":true},
        {"value":400,"clue":"This process tests whether a calibrated model reasonably reproduces independent observed conditions.","answer":"What is validation?"},
        {"value":400,"clue":"This is the model of existing conditions, built and calibrated before any alternatives are tested.","answer":"What is the base model?","off":true},
        {"value":600,"clue":"Traffic counts, speeds, travel times, and queues are examples of these used to judge model performance.","answer":"What are calibration measures/targets?"},
        {"value":600,"clue":"If queues spill past the edge of the network, this needs to be extended.","answer":"What is the study area (model limits)?","off":true},
        {"value":800,"clue":"Running several simulations with different random seeds helps quantify this characteristic of microsimulation results.","answer":"What is stochastic variability?"},
        {"value":800,"clue":"Vehicles still waiting to enter the network when a run ends are called this.","answer":"What is latent (unserved) demand?","off":true},
        {"value":1000,"clue":"FHWA's calibration strategy has three steps in order: route choice and system performance come after calibrating this at the bottlenecks.","answer":"What is capacity?"},
        {"value":1000,"clue":"In FHWA's three-step calibration strategy, this is calibrated second, after capacity and before system performance.","answer":"What is route choice?","off":true}
      ]
    },

    {
      "name": "Network Anatomy",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"Links begin and end at these points, which mark intersections and other places where the road changes.","answer":"What are nodes?"},
        {"value":200,"clue":"This is the general term for any place where roads meet, cross, merge or split.","answer":"What is a junction?","off":true},
        {"value":400,"clue":"This special node stands for a traffic analysis zone: it is where the zone's trips start and end.","answer":"What is a centroid?"},
        {"value":400,"clue":"A centroid that represents traffic entering or leaving at the edge of the study area is called this.","answer":"What is an external station (gateway)?","off":true},
        {"value":600,"clue":"This network element has separate AB and BA fields, so an observed volume can be stored for each direction of travel.","answer":"What is a link?"},
        {"value":600,"clue":"The letters A and B in AB and BA refer to these, one at each end of a link.","answer":"What are the A node and B node?","off":true},
        {"value":800,"clue":"This special link ties a centroid to the real road network so a zone's trips can get on and off the streets.","answer":"What is a centroid connector?"},
        {"value":800,"clue":"In a Caliper line layer, this field marks a link as one-way or two-way using the values 1, -1 and 0.","answer":"What is the Dir field?","off":true},
        {"value":1000,"clue":"This element joins a lane on one segment to a lane on the next, defining which movements are allowed.","answer":"What is a lane connector?"},
        {"value":1000,"clue":"A segment is divided across its width into these, which is why one link can match many records.","answer":"What are lanes?","off":true}
      ]
    },

    {
      "name": "Demand Toolbox",
      "pinned": true,
      "clues": [
        {"value":200,"clue":"The letters in the BPR volume-delay function stand for this former U.S. federal agency.","answer":"What is the Bureau of Public Roads?"},
        {"value":200,"clue":"The letters TAZ stand for this.","answer":"What is a traffic analysis zone?","off":true},
        {"value":400,"clue":"These four letters stand for the technique that adjusts a trip table until assigned volumes match traffic counts.","answer":"What is ODME (origin-destination matrix estimation)?"},
        {"value":400,"clue":"This describes how the trips in a matrix are spread over the simulation period, for example in 15-minute shares.","answer":"What is a departure-time (temporal) profile?","off":true},
        {"value":600,"clue":"This tool lets you pick a link and see which origins, destinations and paths its traffic comes from.","answer":"What is the critical link tool (critical / select link analysis)?"},
        {"value":600,"clue":"This factor is the hourly volume divided by four times the busiest 15-minute volume.","answer":"What is the peak hour factor (PHF)?","off":true},
        {"value":800,"clue":"ODME does not start from nothing: it adjusts this initial trip table.","answer":"What is the seed (prior) matrix?"},
        {"value":800,"clue":"The BPR function raises this ratio to the power beta.","answer":"What is the volume-to-capacity (v/c) ratio?","off":true},
        {"value":1000,"clue":"In the standard BPR function, these are the classic values of alpha and beta.","answer":"What are 0.15 and 4?"},
        {"value":1000,"clue":"Many different trip tables can reproduce the same counts, which is why ODME results suffer from this mathematical problem.","answer":"What is being underdetermined (non-unique)?","off":true}
      ]
    },

    {
      "name": "Meet TransModeler",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"This Massachusetts-based company develops TransModeler.","answer":"What is Caliper Corporation?"},
        {"value":400,"clue":"TransModeler runs on this operating system.","answer":"What is Microsoft Windows?"},
        {"value":600,"clue":"This Caliper scripting language is used to automate TransModeler and build custom add-ins.","answer":"What is GISDK (the Geographic Information System Developer's Kit)?"},
        {"value":800,"clue":"This two-letter edition of TransModeler is aimed at traffic impact studies and signal optimization.","answer":"What is TransModeler SE?"},
        {"value":1000,"clue":"TransModeler began as a commercial successor to this microsimulation laboratory developed at MIT.","answer":"What is MITSIMLab?"}
      ]
    },

    {
      "name": "Micro, Meso, Macro",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"At this level of fidelity, traffic is treated as an aggregate stream with no individual vehicles at all.","answer":"What is macroscopic simulation?"},
        {"value":400,"clue":"In microscopic mode, TransModeler updates each vehicle's behavior this often.","answer":"What is every one-tenth of a second (0.1 s)?"},
        {"value":600,"clue":"TransModeler's mesoscopic simulator moves vehicles using predefined capacities and this kind of function.","answer":"What is a speed-density function?"},
        {"value":800,"clue":"TransModeler's macroscopic simulator moves vehicles using these functions, which depend on a road's functional class.","answer":"What are volume-delay functions (VDFs)?"},
        {"value":1000,"clue":"This is the term for running micro, meso and macro simulation on different segments of the same network at the same time.","answer":"What is hybrid simulation?"}
      ]
    },

    {
      "name": "Driver Behavior",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"This model governs how a driver adjusts speed in response to the vehicle directly ahead.","answer":"What is the car-following model?"},
        {"value":400,"clue":"A driver makes this type of lane change because they have to, for example to reach an exit ramp on their path.","answer":"What is a mandatory lane change?"},
        {"value":600,"clue":"A driver makes this type of lane change by choice, for example to get around a slower vehicle.","answer":"What is a discretionary lane change?"},
        {"value":800,"clue":"This model decides whether the lead and lag spaces in the target lane are large enough to merge or cross.","answer":"What is gap acceptance?"},
        {"value":1000,"clue":"This is the speed a driver would choose if no other vehicles were in the way; it varies across the driver population.","answer":"What is desired speed (free-flow speed)?"}
      ]
    },

    {
      "name": "Build the Network",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"TransModeler networks are built and stored in this three-letter kind of mapping environment.","answer":"What is GIS (a geographic information system)?"},
        {"value":400,"clue":"Roads in a TransModeler network are stored in this geometric type of GIS layer.","answer":"What is a line layer?"},
        {"value":600,"clue":"A link is divided into these pieces wherever the number of lanes or the geometry changes.","answer":"What are segments?"},
        {"value":800,"clue":"This device, placed on a lane, detects passing vehicles for actuated signals and data collection.","answer":"What is a sensor (detector)?"},
        {"value":1000,"clue":"Name one of the three traffic analysis tools whose data Caliper says TransModeler can import.","answer":"What is CORSIM, Synchro/SimTraffic, or HCS? (any one)"}
      ]
    },

    {
      "name": "Demand & Routes",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"Trips in a trip table are usually split into these groups, such as cars, trucks and buses.","answer":"What are vehicle classes?"},
        {"value":400,"clue":"Instead of a trip table, demand can be entered as these counts of lefts, throughs and rights at intersections.","answer":"What are turning movement volumes?"},
        {"value":600,"clue":"These three letters stand for routing time-varying demand through a network using time-dependent travel times.","answer":"What is DTA (dynamic traffic assignment)?"},
        {"value":800,"clue":"DTA iterates toward this condition, in which no driver can cut their travel time by switching routes.","answer":"What is user equilibrium?"},
        {"value":1000,"clue":"This last step of the four-step travel demand model loads trips onto routes through the network.","answer":"What is traffic assignment?"}
      ]
    },

    {
      "name": "Signals & ITS",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"This type of signal control runs fixed phase durations no matter how much traffic shows up.","answer":"What is pretimed (fixed-time) control?"},
        {"value":400,"clue":"This type of signal control extends or skips phases based on detector calls.","answer":"What is actuated control?"},
        {"value":600,"clue":"TransModeler's actuated controller templates organize phases using this two-part concept.","answer":"What is ring and barrier?"},
        {"value":800,"clue":"This ITS strategy uses a signal on the on-ramp to control the rate at which vehicles enter a freeway.","answer":"What is ramp metering?"},
        {"value":1000,"clue":"These three letters name the strategy of adjusting signal timing to favor an approaching bus.","answer":"What is TSP (transit signal priority)?"}
      ]
    },

    {
      "name": "Calibrate & Report",
      "pinned": false,
      "clues": [
        {"value":200,"clue":"This is one complete execution of the simulation with a single random seed; results are averaged over several of them.","answer":"What is a run (replication)?"},
        {"value":400,"clue":"Statistics are not collected during this initial period, while the empty network fills with vehicles.","answer":"What is the warm-up (seeding) period?"},
        {"value":600,"clue":"Changing this number produces a different stochastic outcome, which is why results are averaged over several runs.","answer":"What is the random seed?"},
        {"value":800,"clue":"This three-letter statistic compares modeled and observed hourly volumes; a value under 5 is commonly treated as a good match.","answer":"What is the GEH statistic?"},
        {"value":1000,"clue":"This volume number of the FHWA Traffic Analysis Toolbox gives guidelines for applying traffic microsimulation software.","answer":"What is Volume III (3)?"}
      ]
    }
  ],

  "final": [
    {"category":"Signal Timing","clue":"This British researcher's 1958 formula gives the cycle length that minimizes delay at a fixed-time signal.","answer":"Who is Webster? (F. V. Webster, Road Research Laboratory)"}
  ]
};
