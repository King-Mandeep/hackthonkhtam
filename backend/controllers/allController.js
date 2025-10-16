import Event from "../models/event.js";

export const showEvents=async(req,res)=>{
    try{
  const currentDate = new Date();

    // find all events where date is >= now
    const events = await Event.find({ date: { $gte: currentDate } })
      .populate("organizer", "name email") // show organizer details
      .sort({ date: 1 }); // sort by upcoming first

    res.status(200).json({
      message: "Upcoming events fetched successfully",
      count: events.length,
      events,
    });
    }
    catch(err){
       res.status(500).json({ message: err.message });
    }
}



export const detailOfEvent=async(req,res)=>{
  try {
    const { id } = req.params; // event id from URL

    // check if valid mongoose ObjectId
    // if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
    //   return res.status(400).json({ message: "Invalid event ID" });
    // }

    // find event and populate organizer details
    const event = await Event.findById(id).populate("organizer", "name email");

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    return res.status(200).json(event);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
}